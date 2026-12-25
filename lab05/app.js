// 953261 Lab 5 — the Kad Café website: every page is built on the server with EJS.
// Write one task, save, and run  npm test.  Keep the order of the tasks in this file.
import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8")); // array of 9 items
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8")); // one object

export const app = express();
app.use(logger);
app.use(express.static("public")); // only style.css is in public this week

// Task 1a — tell Express that the templates are .ejs files (they are in the views folder).
// TODO: one line, app.set(…)
app.set("view engine", "ejs");

// Task 1b — GET / → render views/home.ejs with { title: "Home", shop }
app.get("/", (req, res) => {
  res.render("home", { title: "Home", shop}); // TODO: change this line to res.render(…)
});

// Task 3 — GET /menu → render views/menu.ejs with { title: "Menu", items }
//          GET /menu?category=drink → only that category (the same filter as in Lab 4)
// TODO
app.get("/menu", (req, res) => {
  const category = req.query.category;
  const items = category
    ? menu.filter((item) => item.category === category)
    : menu;

  res.render("menu", { title: "Menu", items });
});
// Task 4 — GET /menu/F01 → render views/item.ejs with { title: item.name, item }
//          unknown id    → status 404, render views/404.ejs with { title: "Not found" }
// TODO
app.get("/menu/:id", (req, res) => {
  const item = menu.find((i) => i.id === req.params.id);
  if (!item) {
    return res.status(404).render("404", { title: "Not found" });
  }
  res.render("item", { title: item.name, item });
});

// Task 6 (solo) — GET /about → render views/about.ejs with { title: "About", shop }
// TODO
app.get("/about", (req, res) => {
  res.render("about", { title: "About", shop});
});

// Task 5 — any other address → status 404, render views/404.ejs.  Keep it LAST.
// TODO
app.use((req, res) => {
  res.status(404).render("404", { title: "Not found" });
});