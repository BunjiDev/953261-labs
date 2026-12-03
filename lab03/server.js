// 953261 Lab 3 — Kad Café API server.  You do NOT need to edit this file.
// It uses only Node's built-in http module. Next week you build the same thing with Express.
//
//   npm start          normal server        http://localhost:3000
//   npm run slow       every API answer waits 2 seconds   → test your "Loading…" message
//   npm run broken     every API answer is 500 Server Error → test your error message
//
// API
//   GET /api/shop          shop details (one object)
//   GET /api/menu          all 9 menu items (array of objects)
//   GET /api/menu?category=drink
//   GET /api/menu/D01      one item, or 404 { "error": "..." }
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function readJSON(name) {
  return JSON.parse(await readFile(join(ROOT, "data", name), "utf8"));
}

function sendJSON(res, status, body) {
  res.writeHead(status, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" });
  res.end(JSON.stringify(body, null, 2));
}

async function handleApi(url, res, { delay, fail }) {
  if (delay > 0) await wait(delay);
  if (fail) return sendJSON(res, 500, { error: "Kitchen is closed (server error)" });

  if (url.pathname === "/api/shop") return sendJSON(res, 200, await readJSON("shop.json"));

  if (url.pathname === "/api/menu") {
    const menu = await readJSON("menu.json");
    const category = url.searchParams.get("category");
    return sendJSON(res, 200, category ? menu.filter((i) => i.category === category) : menu);
  }

  const match = url.pathname.match(/^\/api\/menu\/([A-Za-z0-9]+)$/);
  if (match) {
    const menu = await readJSON("menu.json");
    const item = menu.find((i) => i.id === match[1].toUpperCase());
    return item ? sendJSON(res, 200, item) : sendJSON(res, 404, { error: `No menu item with id ${match[1]}` });
  }

  return sendJSON(res, 404, { error: `No API route ${url.pathname}` });
}

async function handleStatic(url, res) {
  // "/" → public/index.html · "/src/api.js" → src/api.js · "/style.css" → public/style.css
  let path = decodeURIComponent(url.pathname);
  if (path.endsWith("/")) path += "index.html";
  const file = path.startsWith("/src/") ? normalize(join(ROOT, path)) : normalize(join(ROOT, "public", path));
  if (!file.startsWith(ROOT)) return sendJSON(res, 403, { error: "Forbidden" });
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<h1>404 Not Found</h1><p>No file for ${path}</p>`);
  }
}

export function createApp({ delay = 0, fail = false, quiet = false } = {}) {
  return createServer(async (req, res) => {
    const start = Date.now();
    const url = new URL(req.url, "http://localhost");
    res.on("finish", () => {
      if (!quiet) console.log(`${req.method} ${url.pathname}${url.search} → ${res.statusCode} (${Date.now() - start} ms)`);
    });
    try {
      if (req.method !== "GET") return sendJSON(res, 405, { error: "Only GET is allowed in Lab 3" });
      if (url.pathname.startsWith("/api/")) return await handleApi(url, res, { delay, fail });
      return await handleStatic(url, res);
    } catch (err) {
      sendJSON(res, 500, { error: err.message });
    }
  });
}

// Start the server only when this file is run directly (node server.js), not when the tests import it.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const slow = process.argv.includes("--slow");
  const broken = process.argv.includes("--broken");
  const port = Number(process.env.PORT ?? 3000);
  const app = createApp({ delay: slow ? 2000 : 0, fail: broken });
  app.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use. Stop the other server (Ctrl + C in its terminal), or run:  PORT=3001 npm start`);
      process.exit(1);
    }
    throw err;
  });
  app.listen(port, () => {
    console.log(`Kad Café server: http://localhost:${port}${slow ? "   (SLOW: API waits 2 s)" : ""}${broken ? "   (BROKEN: API returns 500)" : ""}`);
    console.log("Stop it with Ctrl + C\n");
  });
}
