// 953261 Lab 4 — Part B warm-up: five Express bugs.   Run:  npm run warmup
// Fix the FUNCTIONS. Do not change the data or the check(...) lines at the bottom.
import express from "express";

// ---------- data (do not edit) ----------
const MENU = [
  { id: "D01", name: "Thai Iced Tea", price: 45 },
  { id: "F01", name: "Khao Soi", price: 70 },
];
const TABLES = [
  { id: 1, seats: 2 },
  { id: 2, seats: 4 },
];

// ---------- Bug 1: the guest waits forever ----------
function helloRoute(app) {
  app.get("/hello", (req, res) => {
    const message = "Sawasdee from Kad Café";
    res.send(message);
  });
}

// ---------- Bug 2: two answers to one request (Q6 again) ----------
function itemRoute(app) {
  app.get("/menu/:id", (req, res) => {
    const item = MENU.find((i) => i.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: "Not on the menu" });
    } else
    res.json({ ...item, currency: "THB" });
  });
}

// ---------- Bug 3: the wrong route answers ----------
function todayRoute(app) {
  app.get("/menu/today", (req, res) => {
    res.send(`Today: Khao Soi`);
  });
  app.get("/menu/:id", (req, res) => {
    res.send(`Menu item ${req.params.id}`);
  });
}

// ---------- Bug 4: the order is empty ----------
function orderRoute(app) {
  app.use(express.json());
  app.post("/orders", (req, res) => {
    const { name } = req.body;
    res.status(201).send(`Order for ${name}`);
  });
}

// ---------- Bug 5: table 2 exists, but nobody finds it ----------
function tableRoute(app) {
  app.get("/tables/:id", (req, res) => {
    const table = TABLES.find((t) => t.id === Number(req.params.id));
    if (!table) return res.status(404).send("No such table");
    res.send(`Table ${table.id} has ${table.seats} seats`);
  });
}

// ---------- checks (do not edit) ----------
async function check(label, addRoutes, method, path, expected, body) {
  const app = express();
  let crash = "";
  addRoutes(app);
  app.use((err, req, res, next) => {
    crash = err.message;
    if (!res.headersSent) res.status(500).send("");
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.on("listening", resolve));
  const options = { method, signal: AbortSignal.timeout(1000) };
  if (body) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}${path}`, options);
    const got = `${res.status} ${await res.text()}`;
    if (crash) console.log(`❌ ${label} → server error: ${crash}`);
    else if (got === expected) console.log(`✅ ${label}`);
    else console.log(`❌ ${label} → got "${got}", expected "${expected}"`);
  } catch (err) {
    const why = err.name === "TimeoutError" ? "no answer after 1 second" : err.message;
    console.log(`❌ ${label} → ${crash ? `server error: ${crash}` : why}`);
  }
  server.closeAllConnections();
  server.close();
}

await check("Bug 1 GET /hello", helloRoute, "GET", "/hello", "200 Sawasdee from Kad Café");
await check("Bug 2 GET /menu/X99", itemRoute, "GET", "/menu/X99", '404 {"error":"Not on the menu"}');
await check("Bug 3 GET /menu/today", todayRoute, "GET", "/menu/today", "200 Today: Khao Soi");
await check("Bug 4 POST /orders", orderRoute, "POST", "/orders", "201 Order for Mint", { name: "Mint" });
await check("Bug 5 GET /tables/2", tableRoute, "GET", "/tables/2", "200 Table 2 has 4 seats");
