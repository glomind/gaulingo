// Text to speech, shared by api/speech.js and scripts/generate-audio.mjs.
const { collectKeys } = require("./gemini-keys");

const TTS_MODEL = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
const GEMINI_BUDGET_MS = 8000; // for all keys together
const GEMINI_MAX_KEYS = 2;
const GOOGLE_TIMEOUT_MS = 6000;

// google: the voice Google Translate has for the language itself. Languages
// without one can only be read by the Indonesian voice.
const DIALECTS = {
  Indonesia: { name: "Indonesian (Bahasa Indonesia)", google: "id" },
  English: { name: "English", google: "en" },
  Sunda: { name: "Sundanese (Basa Sunda)", google: "su" },
  Jawa: { name: "Javanese (Basa Jawa)", google: "jw" },
  Bali: { name: "Balinese (Basa Bali)" },
  Minang: { name: "Minangkabau (Baso Minang)" },
  Batak: { name: "Batak Toba (Hata Batak)" },
  Betawi: { name: "Betawi (Jakarta Malay)" },
  Bugis: { name: "Buginese (Basa Ugi)" },
  Makassar: { name: "Makassarese (Basa Mangkasara')" },
  Banjar: { name: "Banjarese (Bahasa Banjar)" },
  Papua: { name: "Papuan Malay (Melayu Papua)" },
  Madura: { name: "Madurese (Basa Madura)" },
  Aceh: { name: "Acehnese (Basa Aceh)" },
};
const ALIASES = { id: "Indonesia", en: "English" };

function resolveDialect(value) {
  const wanted = String(value || "Indonesia").trim().toLowerCase();
  return (
    ALIASES[wanted] ||
    Object.keys(DIALECTS).find((name) => name.toLowerCase() === wanted) ||
    null
  );
}

function pcmToWav(pcm, sampleRate = 24000) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

const failure = (message, status = 0) =>
  Object.assign(new Error(message), { status });

async function geminiTts(text, dialect, key, timeoutMs) {
  const { name } = DIALECTS[dialect];
  const prompt = `Read the following ${name} phrase aloud with natural ${name} pronunciation. Say it word for word, without translating, answering or adding anything: "${text}"`;
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } },
          },
        },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    },
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw failure(data?.error?.message || "Gemini TTS error", response.status);

  const inline = data?.candidates?.[0]?.content?.parts?.find((part) =>
    part?.inlineData?.mimeType?.startsWith("audio/"),
  )?.inlineData;
  if (!inline?.data) throw failure("Gemini TTS sent no audio", response.status);

  const raw = Buffer.from(inline.data, "base64");
  const isWav = raw.subarray(0, 4).toString("latin1") === "RIFF";
  const rate = Number(inline.mimeType.match(/rate=(\d+)/i)?.[1]) || 24000;
  return isWav ? raw : pcmToWav(raw, rate);
}

async function googleTts(text, dialect) {
  const params = new URLSearchParams({
    client: "gtx",
    ie: "UTF-8",
    dt: "t",
    tl: DIALECTS[dialect].google || "id",
    q: text.slice(0, 200),
  });
  const response = await fetch(
    `https://translate.googleapis.com/translate_tts?${params}`,
    {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(GOOGLE_TIMEOUT_MS),
    },
  );
  if (!response.ok) throw failure("Google TTS error", response.status);
  const audio = Buffer.from(await response.arrayBuffer());
  if (!audio.length) throw failure("Google TTS sent no audio");
  return audio;
}

/**
 * Gemini first, Google Translate after it.
 * `isNative` is false when the Indonesian voice reads another language.
 * On failure the error carries `attempts`, with key numbers but never keys.
 */
async function synthesize(text, dialect, options = {}) {
  const {
    keys = collectKeys("GEMINI_TTS_KEYS"),
    budgetMs = GEMINI_BUDGET_MS,
    nativeOnly = false,
  } = options;
  const attempts = [];
  const deadline = Date.now() + budgetMs;

  for (const [index, key] of keys.slice(0, GEMINI_MAX_KEYS).entries()) {
    const left = deadline - Date.now();
    if (left < 500) break;
    const startedAt = Date.now();
    try {
      const audio = await geminiTts(text, dialect, key, left);
      return { audio, mimeType: "audio/wav", provider: "gemini", isNative: true, attempts };
    } catch (error) {
      attempts.push({
        provider: "gemini",
        key: index + 1,
        status: error.status || 0,
        message: error.message,
        ms: Date.now() - startedAt,
      });
    }
  }

  const isNative = Boolean(DIALECTS[dialect].google);
  if (isNative || !nativeOnly) {
    const startedAt = Date.now();
    try {
      const audio = await googleTts(text, dialect);
      return { audio, mimeType: "audio/mpeg", provider: "google", isNative, attempts };
    } catch (error) {
      attempts.push({
        provider: "google",
        status: error.status || 0,
        message: error.message,
        ms: Date.now() - startedAt,
      });
    }
  } else {
    attempts.push({
      provider: "google",
      status: 0,
      message: `no ${dialect} voice, needs Gemini`,
      ms: 0,
    });
  }

  throw Object.assign(new Error("No TTS provider answered"), { attempts });
}

module.exports = { DIALECTS, resolveDialect, synthesize };
