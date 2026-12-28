// API keys come from environment variables only, comma separated.
const split = (value) =>
  (value || "")
    .split(",")
    .map((key) => key.trim())
    .filter(Boolean);

// The dedicated variable wins; without it, the older shared ones are used.
function collectKeys(primary, env = process.env) {
  const own = split(env[primary]);
  if (own.length) return [...new Set(own)];

  const numbered = Object.keys(env)
    .filter((name) => /^GEMINI_API_KEY(_|$)/.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .flatMap((name) => split(env[name]));
  return [...new Set([...split(env.GEMINI_API_KEYS), ...numbered])];
}

module.exports = { collectKeys };
