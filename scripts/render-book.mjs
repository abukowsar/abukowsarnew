// Rasterise a book PDF into WebP page images for the on-site flip book, so the PDF itself is never served.
// Usage: node scripts/render-book.mjs "<path to chrome.exe>" book-sources/<file>.pdf public/books/<slug> "<temp profile dir>"
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const [chrome, pdfPath, outDir, profile] = process.argv.slice(2);
const TARGET_WIDTH = 1100; // px per page: sharp enough to read, not print quality
mkdirSync(outDir, { recursive: true });
const pdfB64 = readFileSync(resolve(pdfPath)).toString("base64");

const port = 9334;
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => {
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (res.result?.exceptionDetails) throw new Error(JSON.stringify(res.result.exceptionDetails));
  return res.result.result.value;
};

await send("Runtime.enable");
await evaluate(`(async () => {
  const lib = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs");
  lib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
  const bin = Uint8Array.from(atob(${JSON.stringify(pdfB64)}), (c) => c.charCodeAt(0));
  window.__pdf = await lib.getDocument({ data: bin }).promise;
  return true;
})()`);
const pages = await evaluate("window.__pdf.numPages");
let size;
for (let n = 1; n <= pages; n++) {
  const dataUrl = await evaluate(`(async () => {
    const p = await window.__pdf.getPage(${n});
    const base = p.getViewport({ scale: 1 });
    const vp = p.getViewport({ scale: ${TARGET_WIDTH} / base.width });
    const c = document.createElement("canvas");
    c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    await p.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    return c.toDataURL("image/png");
  })()`);
  const png = Buffer.from(dataUrl.split(",")[1], "base64");
  const file = `${outDir}/${String(n).padStart(2, "0")}.webp`;
  const info = await sharp(png).webp({ quality: 80 }).toFile(file);
  size ??= { width: info.width, height: info.height };
  console.log("wrote", file, info.size);
}
writeFileSync(`${outDir}/manifest.json`, JSON.stringify({ pages, ...size }, null, 2));
ws.close(); proc.kill();
