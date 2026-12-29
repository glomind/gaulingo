// Audio for text that has no static file (mostly Gali's answers).
// GET /api/speech?text=...&lang=Sunda   (POST with the same fields still works)
const { resolveDialect, synthesize } = require("../lib/tts");

const MAX_TEXT = 500;
const LONG_CACHE = "public, max-age=86400, s-maxage=31536000, immutable";
// The Indonesian voice stood in for another language. The same URL can sound
// better once Gemini answers again, so this one must not stay for a year.
const SHORT_CACHE = "public, max-age=300, s-maxage=3600";

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store"); // errors are never cached
  if (!["GET", "POST"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const { text, lang } = (req.method === "GET" ? req.query : req.body) || {};
  const dialect = resolveDialect(lang);
  if (typeof text !== "string" || !text.trim() || text.length > MAX_TEXT || !dialect)
    return res.status(400).json({ error: "invalid_request" });

  try {
    const speech = await synthesize(text.trim(), dialect);
    if (speech.attempts.length)
      console.error("Speech fallback:", JSON.stringify(speech.attempts));
    res.setHeader("Content-Type", speech.mimeType);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Gali-Audio-Provider", speech.provider);
    if (req.method === "GET")
      res.setHeader("Cache-Control", speech.isNative ? LONG_CACHE : SHORT_CACHE);
    return res.status(200).send(speech.audio);
  } catch (error) {
    console.error("Speech failed:", JSON.stringify(error.attempts || error.message));
    return res.status(503).json({ error: "busy" });
  }
};
