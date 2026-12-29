// Makes the static audio of every fixed phrase. See "Audio & Gali" in README.md.
//
//   npm run audio:generate -- [--dry-run] [--dialect=Bali] [--force]
//                             [--allow-indonesian-voice] [--rpm=3]
//
// Files that already exist are skipped, so a stopped run can be started again.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const { DIALECTS, synthesize } = require("../lib/tts.js");
const { collectKeys } = require("../lib/gemini-keys.js");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "audio");
const CONCURRENCY = 2;
const PAUSE_MS = 250; // after every request, per worker
const MAX_FAILURES_IN_A_ROW = 6;
const QUOTA_WAIT_MS = 61000; // the quota per minute is free again after this
const MAX_QUOTA_WAITS = 3; // in a row; still refused means the day's quota is gone

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const isForced = args.includes("--force");
const nativeOnly = !args.includes("--allow-indonesian-voice");
// Gemini requests per minute. The free tier allows 3.
const rpm = Number(args.find((a) => a.startsWith("--rpm="))?.split("=")[1]) || 3;
const onlyDialect = args.find((a) => a.startsWith("--dialect="))?.split("=")[1];
if (onlyDialect && !DIALECTS[onlyDialect]) {
  console.error(`Unknown dialect. Use one of: ${Object.keys(DIALECTS).join(", ")}`);
  process.exit(2);
}

const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- Phrases ----------
function loadPhraseData() {
  const window = {};
  const context = vm.createContext({
    window,
    location: { pathname: "/" },
    document: { readyState: "complete", addEventListener() {} },
  });
  const dir = path.join(ROOT, "src/phrases");
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".js")))
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), context, {
      filename: file,
    });
  return window;
}

const decodeHtml = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

function collectPhrases() {
  const found = new Map();
  const add = (dialect, text) => {
    if (!DIALECTS[dialect]) throw new Error(`Unknown dialect "${dialect}": ${text}`);
    const clean = text.trim();
    if (clean) found.set(`${dialect}|${clean}`, { dialect, text: clean });
  };

  const data = loadPhraseData();
  // Situation pages: window.<name>PhrasesData
  for (const [name, packs] of Object.entries(data)) {
    if (!name.endsWith("PhrasesData")) continue;
    for (const [dialect, list] of Object.entries(packs))
      list.forEach((item) => add(dialect, item.phrase));
  }
  // Phrase of the day
  data.dataFrasaLokal.forEach((item) => add(item.daerah, item.asli));
  // Search
  const search = data.GALI_SEARCH;
  search.phrases.forEach(([, phrase]) => add("Indonesia", phrase));
  search.starters.forEach(([dialect, phrase]) => add(dialect, phrase));
  for (const packs of Object.values(search.local))
    for (const [dialect, list] of Object.entries(packs))
      list.forEach((phrase) => add(dialect, phrase));
  // Play buttons written in the HTML
  const pages = [
    ...fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")),
    ...fs.readdirSync(path.join(ROOT, "situations")).map((f) => `situations/${f}`),
  ];
  for (const page of pages)
    for (const [, phrase] of read(page).matchAll(/data-play-phrase="([^"]+)"/g))
      add("Indonesia", decodeHtml(phrase));
  // Default phrase of the day, Gali's backup answers
  for (const [, phrase] of read("script.js").matchAll(/^ {2}asli: "([^"]+)"/gm))
    add("Indonesia", phrase);
  if (fs.existsSync(path.join(ROOT, "src/gali-chat.js")))
    for (const [, phrase] of read("src/gali-chat.js").matchAll(/phrase: "([^"]+)"/g))
      add("Indonesia", phrase);

  return [...found.values()];
}

function audioPath({ dialect, text }) {
  const slug =
    text
      .normalize("NFD")
      .toLowerCase()
      .replace(/[\u0300-\u036f'’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48)
      .replace(/-$/, "") || "audio";
  const hash = createHash("sha256").update(`${dialect}|${text}`).digest("hex");
  return `${dialect.toLowerCase()}/${slug}-${hash.slice(0, 6)}.mp3`;
}

// ---------- Files ----------
function toMp3(input) {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn(
      process.env.FFMPEG_PATH || "ffmpeg",
      ["-hide_banner", "-loglevel", "error", "-i", "pipe:0", "-ac", "1", "-b:a", "64k", "-f", "mp3", "pipe:1"],
      { windowsHide: true },
    );
    const chunks = [];
    let message = "";
    ffmpeg.stdout.on("data", (chunk) => chunks.push(chunk));
    ffmpeg.stderr.on("data", (chunk) => (message += chunk));
    ffmpeg.on("error", reject);
    ffmpeg.on("close", (code) => {
      const mp3 = Buffer.concat(chunks);
      if (code === 0 && mp3.length > 500) resolve(mp3);
      else reject(new Error(`FFmpeg failed: ${message.trim() || `exit ${code}`}`));
    });
    ffmpeg.stdin.on("error", () => {}); // reported by "close"
    ffmpeg.stdin.end(input);
  });
}

// Never leaves half a file behind
function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(`${file}.tmp`, content);
  fs.renameSync(`${file}.tmp`, file);
}

function writeManifest(phrases) {
  const manifest = {};
  for (const phrase of phrases) {
    const file = audioPath(phrase);
    if (fs.existsSync(path.join(OUT, file)))
      manifest[`${phrase.dialect}|${phrase.text}`] = `/audio/${file}`;
  }
  writeFile(path.join(OUT, "manifest.json"), `${JSON.stringify(manifest, null, 1)}\n`);
  return manifest;
}

// ---------- Run ----------
const phrases = collectPhrases();
const wanted = phrases.filter((p) => !onlyDialect || p.dialect === onlyDialect);
const todo = wanted.filter(
  (p) => isForced || !fs.existsSync(path.join(OUT, audioPath(p))),
);
console.log(
  `${phrases.length} unique phrases, ${wanted.length} selected, ${wanted.length - todo.length} already there, ${todo.length} to make`,
);

if (isDryRun) {
  const count = {};
  todo.forEach((p) => (count[p.dialect] = (count[p.dialect] || 0) + 1));
  console.table(count);
  process.exit(0);
}

await toMp3Check();
async function toMp3Check() {
  const silence = Buffer.alloc(44 + 24000);
  silence.write("RIFF", 0);
  silence.writeUInt32LE(36 + 24000, 4);
  silence.write("WAVEfmt ", 8);
  silence.writeUInt32LE(16, 16);
  silence.writeUInt16LE(1, 20);
  silence.writeUInt16LE(1, 22);
  silence.writeUInt32LE(24000, 24);
  silence.writeUInt32LE(48000, 28);
  silence.writeUInt16LE(2, 32);
  silence.writeUInt16LE(16, 34);
  silence.write("data", 36);
  silence.writeUInt32LE(24000, 40);
  try {
    await toMp3(silence);
  } catch (error) {
    console.error(`FFmpeg with MP3 support is needed (PATH or FFMPEG_PATH). ${error.message}`);
    process.exit(2);
  }
}

let keys = collectKeys("GEMINI_TTS_KEYS");
if (!keys.length) console.log("No Gemini key: only languages with a Google voice can be made");
const queue = [...todo];
const errors = [];
const made = {};
let failuresInARow = 0;
let done = 0;

// Spreads the Gemini requests of all workers over the minute
let nextTurn = 0;
let quotaWaits = 0;
async function geminiTurn() {
  const turn = Math.max(Date.now(), nextTurn);
  nextTurn = turn + 64000 / rpm; // a little slower than the limit
  await sleep(turn - Date.now());
}

async function worker() {
  while (queue.length && failuresInARow < MAX_FAILURES_IN_A_ROW) {
    const phrase = queue.shift();
    // Nothing to ask for: no request, no pause
    const isPossible = keys.length || DIALECTS[phrase.dialect].google || !nativeOnly;
    try {
      if (!isPossible)
        throw Object.assign(new Error("needs a Gemini key"), { isSkipped: true });
      if (keys.length) await geminiTurn();
      const speech = await synthesize(phrase.text, phrase.dialect, {
        keys,
        nativeOnly,
        budgetMs: 60000,
      });
      if (speech.provider === "gemini") quotaWaits = 0;
      writeFile(path.join(OUT, audioPath(phrase)), await toMp3(speech.audio));
      const label = `${phrase.dialect} (${speech.provider})`;
      made[label] = (made[label] || 0) + 1;
      failuresInARow = 0;
    } catch (error) {
      if (keys.length && isQuotaGone(error.attempts)) {
        if (++quotaWaits <= MAX_QUOTA_WAITS) {
          queue.unshift(phrase);
          nextTurn = Math.max(nextTurn, Date.now() + QUOTA_WAIT_MS);
          continue;
        }
        console.log(`Gemini quota is gone: ${error.attempts[0].message}`);
        keys = []; // stop asking Gemini in this run
      }
      errors.push({
        ...phrase,
        error: error.message,
        attempts: error.attempts,
      });
      if (!error.isSkipped) failuresInARow++;
    }
    done++;
    if (isPossible && done % 10 === 0) {
      console.log(`${done}/${todo.length}`);
      writeManifest(phrases);
    }
    if (isPossible) await sleep(PAUSE_MS);
  }
}
function isQuotaGone(attempts = []) {
  const gemini = attempts.filter((a) => a.provider === "gemini");
  return gemini.length > 0 && gemini.every((a) => a.status === 429);
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));

errors.push(...queue.map((p) => ({ ...p, error: "not tried, run stopped early" })));
writeFile(path.join(OUT, "_errors.json"), `${JSON.stringify(errors, null, 1)}\n`);
const manifest = writeManifest(phrases);

console.table(made);
console.log(
  `Made ${todo.length - errors.length}, skipped ${wanted.length - todo.length}, failed ${errors.length}. Manifest: ${Object.keys(manifest).length} of ${phrases.length}.`,
);
if (errors.length) process.exitCode = 1;
