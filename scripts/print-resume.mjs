// Regenerate public/resume.pdf from the /resume page (dev server must be running).
// Usage: node scripts/print-resume.mjs "<path to chrome.exe>" http://localhost:3000/resume public/resume.pdf "<temp profile dir>"
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [chrome, url, out, profile] = process.argv.slice(2);
const port = 9333;
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--blink-settings=preferredColorScheme=1", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable");
await send("Page.navigate", { url });
await sleep(6000);
const res = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, pageRanges: "1-2", displayHeaderFooter: false, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
if (!res.result) { console.error(JSON.stringify(res.error)); } else { writeFileSync(out, Buffer.from(res.result.data, "base64")); console.log("written", out); }
ws.close(); proc.kill();
