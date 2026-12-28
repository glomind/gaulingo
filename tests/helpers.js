// Upstream services are mocked: no key, network or quota needed.
const { afterEach, beforeEach } = require("node:test");
const gali = require("../api/gali");

const realFetch = globalThis.fetch;
const realError = console.error;
let calls;
let logs;

beforeEach(() => {
  calls = [];
  logs = [];
  console.error = (...args) => logs.push(args.join(" "));
  for (const name of Object.keys(process.env))
    if (name.startsWith("GEMINI_")) delete process.env[name];
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

const mock = (answer) => {
  globalThis.fetch = async (url, options = {}) => {
    const call = { url: String(url), key: options.headers?.["x-goog-api-key"], ...options };
    calls.push(call);
    const { status = 200, body, raw } = await answer(call, calls.length);
    return new Response(raw ?? JSON.stringify(body), { status });
  };
};
const run = async (handler, req) => {
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
    send(body) { this.body = body; return this; },
  };
  await handler({ method: "POST", ...req }, res);
  return res;
};
const say = (role, text) => ({ role, parts: [{ text }] });
const ask = (history = [say("user", "hi")]) => run(gali, { body: { lang: "en", history } });
const answer = (reply) => ({
  body: { candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] },
});
const good = { intro: "Say:", phrase: "Hatur nuhun", language: "Sunda", meaning: "Thanks", tip: "", chips: [], audioRequired: true };
const busy = { status: 503, body: { error: { message: "secret upstream detail" } } };

module.exports = {
  answer,
  ask,
  busy,
  good,
  mock,
  run,
  say,
  get calls() {
    return calls;
  },
  get logs() {
    return logs;
  },
};
