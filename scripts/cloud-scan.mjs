// Runs the real Meme Radar page headlessly for a few minutes so it scans, safety-checks,
// logs new coins and grades old ones, then saves the track record for every device to read.
// Usage: node scripts/cloud-scan.mjs <data-dir>
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA = path.resolve(process.argv[2] || "data");
const RUN_MS = Number(process.env.RUN_MS || 210000);
const LOG_FILE = path.join(DATA, "trlog.json");
const SAFE_FILE = path.join(DATA, "safe.json");

// Scanner settings (Jon's): min liquidity $5K, mcap $20K–$5M, alert at 70, scan every 30s
const SETTINGS = { "f-minliq": "5000", "f-minmc": "20000", "f-maxmc": "5000000", "f-alert": "70", "f-int": "30", "f-clanmode": "roster", mig_roster1: 1 };

const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
const prev = readJSON(LOG_FILE, { log: [] });
const safe = readJSON(SAFE_FILE, {});

const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".md": "text/plain" };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const seed = { trlog: prev.log, safe3: safe, ...SETTINGS };
const browser = await chromium.launch();
const ctx = await browser.newContext();
await ctx.addInitScript(s => {
  if (sessionStorage.getItem("seeded")) return;
  for (const [k, v] of Object.entries(s)) localStorage.setItem("mr_" + k, JSON.stringify(v));
  sessionStorage.setItem("seeded", "1");
}, seed);
const page = await ctx.newPage();
let errors = 0;
page.on("pageerror", e => { errors++; console.log("page error:", e.message); });
// the always-on log is the source here; don't load the cloud copy back into the page
await page.route("https://raw.githubusercontent.com/**", r => r.fulfill({ status: 404, body: "" }));
await page.goto(`http://127.0.0.1:${port}/index.html`);
await page.waitForTimeout(RUN_MS);

const out = await page.evaluate(() => ({
  log: JSON.parse(localStorage.getItem("mr_trlog") || "[]"),
  safe: JSON.parse(localStorage.getItem("mr_safe3") || "{}"),
  ver: (document.getElementById("ver") || {}).textContent || "",
  scanned: (document.getElementById("st-time") || {}).textContent || "",
}));
await browser.close();
server.close();

// never shrink the log because of a bad run
const log = out.log.length >= prev.log.length ? out.log : prev.log;
fs.mkdirSync(DATA, { recursive: true });
fs.writeFileSync(LOG_FILE, JSON.stringify({ updated: Date.now(), ver: out.ver, log }));
fs.writeFileSync(SAFE_FILE, JSON.stringify(out.safe));
const graded = log.filter(r => r.h24).length;
console.log(`${out.ver} | ${out.scanned} | logged ${log.length} (was ${prev.log.length}) | graded ${graded} | page errors ${errors}`);
