// 953261 Lab 4 — the Kad Café server in Express 5.
// The Week 3 server.js needed about 100 lines of node:http. You write the same API here, and add orders.
// Write one task at a time, save, then run  npm test  in the second terminal.
import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8")); // array of 9 items
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8")); // one object

let orders = []; // in memory: empty again after every restart (a database comes in Week 8)
let nextId = 1; // the id of the next order

export const app = express();
app.use(logger);

// An example to copy. Open http://localhost:3000/api/hello
app.get("/api/hello", (req, res) => {
  res.json({ message: "Sawasdee from Kad Café" });
});

// Task 1 — serve the files in the public folder (index.html, style.css, main.js, try.html).
//   Hint: one line, app.use( … )
// TODO Task 1
app.use(express.static("public"));

// Task 5a — read JSON request bodies into req.body. It must be ABOVE the routes that use req.body.
// TODO Task 5a
app.use(express.json());


// Task 2 — GET /api/shop → the shop object
// TODO Task 2
app.get("/api/shop", (req, res) => {
  res.json(shop);
});

// Task 3 — GET /api/menu → all 9 items · GET /api/menu?category=drink → only that category
//   Hint: req.query.category is undefined when there is no ?category=
// TODO Task 3
app.get("/api/menu", (req, res) => {
  const { category } = req.query;
  if ( category ) {
    return res.json(menu.filter((item) => item.category === category))
  }
  res.json(menu);
});

// Task 4 — GET /api/menu/F01 → one item · unknown id → 404 { error: "No menu item with id X99" }
//   Hint: menu.find, then  return  the 404 answer
// TODO Task 4
app.get("/api/menu/:id", (req, res) => {
  const item = menu.find((entry) => entry.id === req.params.id)

  if(!item) {
    return res.status(404).json({
      error: `No menu item with id ${req.params.id}`
    });
  }
  return res.json(item);
});
// Task 5b — POST /api/orders with the body { "itemId": "D01", "qty": 2 }
//   unknown itemId                       → 400 { error: "..." }
//   qty is not a whole number, or is < 1 → 400 { error: "..." }      Hint: Number.isInteger(qty)
//   OK → save it in orders and answer 201 with { id: 1, itemId: "D01", name: "Thai Iced Tea", qty: 2, total: 90 }
//   Start with:  const { itemId, qty } = req.body ?? {};
// TODO Task 5b
app.post("/api/orders", (req, res) => {
  const { itemId, qty } = req.body ?? {};

  const menuItem = menu.find((entry) => entry.id === itemId);
  if (!menuItem) {
    return res.status(400).json({
      error: `Unknown itemId: ${itemId}`,
    });
  }

  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      error: "qty must be a whole number of at least 1",
    });
  }

  const order = {
    id: nextId++,
    itemId: menuItem.id,
    name: menuItem.name,
    qty,
    total: menuItem.price * qty,
  };

  orders.push(order);
  return res.status(201).json(order);
});

// Task 6 — GET /api/orders → all orders (an empty array at the start)
// TODO Task 6
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// Task 8 (Part D, solo) — DELETE /api/orders/1 → 204, no body · unknown id → 404 { error: "..." }
// TODO Task 8
app.delete("/api/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = orders.findIndex((order) => order.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: `No order with id ${req.params.id}`,
    });
  }

  orders.splice(index, 1);
  return res.status(204).send();
});

// Task 7 — any other /api address → 404 { error: "No route GET /api/pizza" }.  Keep it LAST.
//   Hint: app.use("/api", (req, res) => { … })   req.method   req.originalUrl
// TODO Task 7
app.use("/api", (req, res) => {
  res.status(404).json({
    error: `No route ${req.method} ${req.originalUrl}`,
  });
});
