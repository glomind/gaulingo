// Takes 20 real seconds; its own file so it runs next to the others.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { ask } = require("./helpers");

test("gali: gives up within 20 seconds when Gemini hangs", async () => {
  process.env.GEMINI_CHAT_KEYS = "k1,k2,k3,k4";
  globalThis.fetch = (_, { signal }) =>
    new Promise((_, reject) => {
      const alive = setInterval(() => {}, 1000);
      signal.addEventListener("abort", () => {
        clearInterval(alive);
        reject(signal.reason);
      });
    });
  const startedAt = Date.now();
  const res = await ask();
  assert.equal(res.code, 503);
  assert.deepEqual(res.body, { error: "busy" });
  assert.ok(Date.now() - startedAt < 20500);
});
