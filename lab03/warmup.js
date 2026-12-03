// 953261 Lab 3 — Part B warm-up five async bugs.   Run:  npm run warmup
// Fix the FUNCTIONS. Do not change the helpers or the check(...) lines at the bottom.

// ---------- helpers (do not edit) ----------
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const MENU_TEXT =
  '[{"id":"D01","name":"Thai Iced Tea","price":45},{"id":"F01","name":"Khao Soi","price":70},{"id":"S01","name":"Mango Sticky Rice","price":80}]';

// Pretend these talk to a server: they take time, so they return a Promise.
async function findItemSlow(id) {
  await wait(100);
  return JSON.parse(MENU_TEXT).find((item) => item.id === id);
}
async function brew(drink) {
  await wait(200);
  if (drink === "Durian Latte") throw new Error("Kitchen is closed");
  return { drink, ready: true };
}

// ---------- Bug 1: JSON is text ----------
function countItems(text) {
  return JSON.parse(text).length;
}

// ---------- Bug 2: a Promise is not the value ----------
async function getPrice(id) {
  const item = await findItemSlow(id);
  return item.price;
}

// ---------- Bug 3: .then without return (Q6 again) ----------
function drinkName(drink) {
  return brew(drink).then((order) => {
    return order.drink.toUpperCase();
  });
}

// ---------- Bug 4: no plan for errors ----------
async function safeBrew(drink) {
  try {
    const order = await brew(drink);
    return `${order.drink} is ready`;
  } catch (err) {
    return `Sorry, ${drink} is not available`;
  }
}
// ---------- Bug 5: one at a time ----------
async function brewAll(drinks) {
  return Promise.all(
    drinks.map((drink) => {
      brew(drink);
    }),
  );
}

// ---------- checks (do not edit) ----------
async function check(label, run, expected, maxMs = Infinity) {
  const start = Date.now();
  try {
    const got = await run();
    const ms = Date.now() - start;
    const same = JSON.stringify(got) === JSON.stringify(expected);
    if (same && ms <= maxMs) console.log(`✅ ${label}`);
    else if (!same)
      console.log(
        `❌ ${label} → got ${JSON.stringify(got) ?? "undefined"}, expected ${JSON.stringify(expected)}`,
      );
    else
      console.log(
        `❌ ${label} → right answer, but took ${ms} ms (must be under ${maxMs} ms)`,
      );
  } catch (err) {
    console.log(`❌ ${label} → crashed: ${err.message}`);
  }
}

await check("Bug 1 countItems(MENU_TEXT)", () => countItems(MENU_TEXT), 3);
await check("Bug 2 getPrice('D01')", () => getPrice("D01"), 45);
await check(
  "Bug 3 drinkName('Thai Iced Tea')",
  () => drinkName("Thai Iced Tea"),
  "THAI ICED TEA",
);
await check(
  "Bug 4 safeBrew('Durian Latte')",
  () => safeBrew("Durian Latte"),
  "Sorry, Durian Latte is not available",
);
await check(
  "Bug 5 brewAll(3 drinks)",
  async () =>
    (await brewAll(["Americano", "Iced Latte", "Thai Iced Tea"])).length,
  3,
  400,
);
