const GEMINI_TTS_MODEL = "gemini-2.5-flash-preview-tts";

function sendJson(res, status, body) {
  return res.status(status).json(body);
}

function sendAudio(res, audio, mimeType, provider) {
  res.setHeader("Content-Type", mimeType);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Length", String(audio.length));
  res.setHeader("X-Gali-Audio-Provider", provider);
  return res.status(200).send(audio);
}

function collectGeminiKeys() {
  const fromList = (process.env.GEMINI_API_KEYS || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  const fromEnv = Object.keys(process.env)
    .filter((name) => name === "GEMINI_API_KEY" || name.startsWith("GEMINI_API_KEY_"))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => (process.env[name] || "").trim())
    .filter(Boolean);

  return [...new Set([...fromList, ...fromEnv])];
}

function pcmToWav(pcmBuffer, sampleRate = 24000) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmBuffer.length;

  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

async function requestGeminiAudio(apiKey, promptText, voiceName = "Kore") {
  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
      signal: AbortSignal.timeout(30000),
    },
  );

  const result = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    throw new Error(result?.error?.message || `Gemini TTS HTTP ${upstream.status}`);
  }

  const audioPart = result?.candidates?.[0]?.content?.parts?.find(
    (part) =>
      part?.inlineData?.data &&
      part?.inlineData?.mimeType?.startsWith("audio/"),
  );

  if (!audioPart) return null;

  const rawBuffer = Buffer.from(audioPart.inlineData.data, "base64");
  const mime = audioPart.inlineData.mimeType || "";
  const rateMatch = mime.match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;

  const isAlreadyWav = rawBuffer.slice(0, 4).toString("ascii") === "RIFF";
  return {
    audio: isAlreadyWav ? rawBuffer : pcmToWav(rawBuffer, sampleRate),
    mimeType: "audio/wav",
  };
}

async function tryGeminiMultiKeys(text, lang, keys) {
  let lastError = "GEMINI_API_KEY belum diisi";
  const clean = text.trim();
  const langLabel = lang === "en" ? "English" : "Indonesian";

  for (let index = 0; index < keys.length; index++) {
    try {
      const ttsPrompt = `Read aloud the following ${langLabel} phrase word-for-word without answering or adding extra words: "${clean}"`;
      const result = await requestGeminiAudio(keys[index], ttsPrompt, "Kore");
      if (result) return { ...result, provider: `gemini-tts-${index + 1}` };
    } catch (error) {
      lastError = `Gemini #${index + 1}: ${error.message}`;
    }
  }

  throw new Error(lastError);
}

async function tryFreeGoogleTts(text, lang = "id") {
  const tl = lang === "en" ? "en" : "id";
  const snippet = text.slice(0, 200);
  const url = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${tl}&dt=t&q=${encodeURIComponent(snippet)}`;
  const upstream = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(10000),
  });

  if (!upstream.ok) throw new Error(`Google TTS HTTP ${upstream.status}`);
  const audio = Buffer.from(await upstream.arrayBuffer());
  if (!audio.length) throw new Error("Google TTS kosong");

  return { audio, mimeType: "audio/mpeg", provider: "google-free-tts" };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const { text, lang = "id" } = req.body || {};
  if (typeof text !== "string" || !text.trim() || text.length > 500) {
    return sendJson(res, 400, {
      error: "Teks audio nggak valid (maksimal 500 karakter).",
    });
  }

  const cleanText = text.trim();
  const safeLang = lang === "en" ? "en" : "id";
  const geminiKeys = collectGeminiKeys();
  const errors = [];

  if (geminiKeys.length) {
    try {
      const geminiResult = await tryGeminiMultiKeys(cleanText, safeLang, geminiKeys);
      return sendAudio(res, geminiResult.audio, geminiResult.mimeType, geminiResult.provider);
    } catch (error) {
      errors.push(error.message);
    }
  }

  try {
    const freeResult = await tryFreeGoogleTts(cleanText, safeLang);
    return sendAudio(res, freeResult.audio, freeResult.mimeType, freeResult.provider);
  } catch (error) {
    errors.push(error.message);
  }

  return sendJson(res, 502, {
    error: errors.join(" | ") || "Semua server audio lagi penuh.",
  });
};
