// 953261 Lab 3 — turning data into HTML.
// Every function here takes data and RETURNS a string. No fetch, no document: that is main.js's job.

// Given: makes text safe to put inside HTML ("<" becomes "&lt;"). More on why in Week 11.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Task 5 — one menu item as a card. Use destructuring, a template literal and escapeHtml(name).
//   <li class="card" data-id="D01"><h3>Thai Iced Tea</h3><p>45 THB</p></li>
//   sold out: class "card sold-out" and the text "50 THB · sold out"
export function menuCard(item) {
  const { id, name, price, available } = item;
  const soldOut = !available;
  const cardClass = soldOut ? "card sold-out" : "card";
  const priceText = soldOut ? `${price} THB · sold out` : `${price} THB`;

  return `<li class="${cardClass}" data-id="${escapeHtml(id)}"><h3>${escapeHtml(name)}</h3><p>${priceText}</p></li>`;
}

// Task 6 — all cards as ONE string. An empty array gives <li class="empty">No items found</li>
//   Hint: map, then join. Which separator?
export function menuList(items) {
  if (items.length === 0) {
    return `<li class="empty">No items found</li>`;
  }
  return items.map(menuCard).join("");
}

// Task 7 — "all" returns the whole menu; "drink", "food" or "dessert" returns only that category.
export function filterMenu(menu, category) {
  if(category === "all") {
    return menu;
  }
  return menu.filter((item) => item.category === category);
}
