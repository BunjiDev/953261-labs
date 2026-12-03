// 953261 Lab 3 — talking to the API with fetch, async and await.
// These functions run in the browser (public/main.js imports them) AND in Node (npm test).
// base is "" in the browser (same server), and "http://localhost:<port>" in the tests.
// Rule: use await, not .then().

// Task 1 — fetch a URL and return the parsed JSON.
//   If the server answers with an error status (404, 500…), throw new Error(`HTTP ${status}`).
//   Hint: two awaits. res.ok is false for 404 and 500.
export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

// Task 2 — all menu items: GET /api/menu
//   Hint: one line that uses getJSON and a template literal: `${base}/api/menu`
export async function getMenu(base = "") {
  return await getJSON(`${base}/api/menu`);
}

// Task 3 — one item: GET /api/menu/<id>   (an unknown id throws "HTTP 404")
export async function getItem(id, base = "") {
  return await getJSON(`${base}/api/menu/${id}`);
}

// Task 4 — the shop (GET /api/shop) AND the menu, fetched at the same time with Promise.all.
//   Returns { shop, menu }
export async function getPageData(base = "") {
  const [shop, menu] = await Promise.all([
    getJSON(`${base}/api/shop`),
    getMenu(base),
  ]);
  return { shop, menu };
}

// Task 8 (Part D, solo) — current weather in Chiang Mai from the public Open-Meteo API.
//   Returns { temperature, humidity, time }   — look at the JSON in your browser first!
export const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=18.79&longitude=98.98" +
  "&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok";

export async function getWeather() {
  const url = WEATHER_URL;
  const data = await getJSON(url);

  const temperature = data.current.temperature_2m;
  const humidity = data.current.relative_humidity_2m;
  const time = data.current.time; 


  return { temperature, humidity , time };
}
