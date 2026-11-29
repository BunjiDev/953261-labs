// 953261 Lab 2 — Kad Café daily report
// Run:  npm start
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { menuLine, orderTotal, averageOrder, itemsWithTag } from "./src/cafe.js";

console.log("=== Kad Café menu ===");
menu.forEach((item) => console.log(menuLine(item)));

console.log("\n=== Today's orders ===");
orders.forEach((order) => {
  const { id, customer } = order;
  console.log(`${id} ${customer} — ${orderTotal(order, menu)} THB`);
});

console.log("\n=== Summary ===");
const totalSales = orders
  .map((order) => orderTotal(order, menu))
  .reduce((sum, total) => sum + total, 0);

console.log(`Orders: ${orders.length}`);
console.log(`Total sales: ${totalSales} THB`);
console.log(`Average order: ${averageOrder(orders, menu)} THB`);

console.log("\n=== Spicy items (my function) ===");
console.log(itemsWithTag(menu, "spicy").join(", "));