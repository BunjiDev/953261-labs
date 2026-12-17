// 953261 Lab 4 — the order page. It runs in the BROWSER and calls the API you write in app.js.
// You do NOT need to edit this file. It works as soon as your routes work.
const $ = (selector) => document.querySelector(selector);

const safe = (text) => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

// One function for every request: GET, POST and DELETE.
async function api(method, path, body) {
  const options = { method };
  if (body) {
    options.headers = { "Content-Type": "application/json" }; // "the body is JSON"
    options.body = JSON.stringify(body);
  }
  const res = await fetch(path, options);
  if (res.status === 204) return null; // 204 = OK, no body
  const isJSON = res.headers.get("content-type")?.includes("json");
  const data = isJSON ? await res.json() : null;
  if (!res.ok) throw new Error(data?.error ?? `${method} ${path} → ${res.status}`);
  return data;
}

// Run one action and show its error on the page, if there is one.
async function run(action) {
  $("#status").textContent = "";
  $("#status").classList.remove("error");
  try {
    await action();
  } catch (err) {
    $("#status").textContent = `Sorry: ${err.message}`;
    $("#status").classList.add("error");
  }
}

async function showShop() {
  const shop = await api("GET", "/api/shop");
  $("#shop-name").textContent = shop.name;
  $("#shop-info").textContent = `${shop.branch} · open ${shop.opens}–${shop.closes}`;
}

async function showMenu() {
  const menu = await api("GET", "/api/menu");
  $("#menu").innerHTML = menu
    .map((m) => `<li><span class="name">${safe(m.name)}</span><span class="price">${m.price} THB</span>
      <button type="button" class="small" data-order="${safe(m.id)}" ${m.available ? "" : "disabled"}>${m.available ? "Order" : "Sold out"}</button></li>`)
    .join("");
}

async function showOrders() {
  const orders = await api("GET", "/api/orders");
  $("#orders").innerHTML = orders
    .map((o) => `<li><span class="name">#${o.id} ${safe(o.name)} × ${o.qty}</span><span class="price">${o.total} THB</span>
      <button type="button" class="small cancel" data-cancel="${o.id}">Cancel</button></li>`)
    .join("") || `<li class="empty">No orders yet</li>`;
  $("#total").textContent = orders.reduce((sum, o) => sum + o.total, 0);
}

// One click listener for all buttons: which data- attribute does the clicked button have?
document.addEventListener("click", (event) => {
  const { order, cancel } = event.target.dataset;
  if (order) run(async () => {
    await api("POST", "/api/orders", { itemId: order, qty: 1 });
    await showOrders();
  });
  if (cancel) run(async () => {
    await api("DELETE", `/api/orders/${cancel}`);
    await showOrders();
  });
});

run(async () => {
  await showShop();
  await showMenu();
  await showOrders();
});
