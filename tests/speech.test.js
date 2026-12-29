const assert = require("node:assert/strict");
const { test } = require("node:test");
const speech = require("../api/speech");
const h = require("./helpers");
const { busy, mock, run } = h;

test("speech: Gemini gets at most 2 keys, then Google in the right language", async () => {
  process.env.GEMINI_TTS_KEYS = "t1,t2,t3";
  process.env.GEMINI_CHAT_KEYS = "chat";
  mock(({ url }) => (url.includes("generativelanguage") ? busy : { raw: "mp3" }));
  const res = await run(speech, { method: "GET", query: { text: "Nuhun", lang: "Sunda" } });
  assert.equal(res.code, 200);
  assert.deepEqual(h.calls.map((c) => c.key), ["t1", "t2", undefined]);
  const [spoken] = JSON.parse(h.calls[0].body).input[0].content;
  assert.equal(spoken.text, "Nuhun"); // read word for word, so no instructions in it
  assert.match(spoken.annotations[0].style, /Sundanese/);
  assert.equal(new URL(h.calls[2].url).searchParams.get("tl"), "su");
  assert.match(res.headers["Cache-Control"], /immutable/);
});

test("speech: Gemini's WAV is passed on", async () => {
  process.env.GEMINI_TTS_KEYS = "t1";
  const data = Buffer.from("RIFFwav").toString("base64");
  mock(() => ({
    body: { steps: [{ type: "model_output", content: [{ type: "audio", mime_type: "audio/wav", data }] }] },
  }));
  const res = await run(speech, { method: "GET", query: { text: "Suksma", lang: "Bali" } });
  assert.equal(res.code, 200);
  assert.equal(res.headers["Content-Type"], "audio/wav");
  assert.equal(String(res.body), "RIFFwav");
  assert.match(res.headers["Cache-Control"], /immutable/);
});

test("speech: a stand-in voice is cached briefly, an error never", async () => {
  mock(() => ({ raw: "mp3" }));
  const bali = await run(speech, { method: "GET", query: { text: "Suksma", lang: "Bali" } });
  assert.doesNotMatch(bali.headers["Cache-Control"], /immutable/);

  mock(() => busy);
  const failed = await run(speech, { method: "GET", query: { text: "Halo", lang: "id" } });
  assert.equal(failed.code, 503);
  assert.deepEqual(failed.body, { error: "busy" });
  assert.equal(failed.headers["Cache-Control"], "no-store");
});
