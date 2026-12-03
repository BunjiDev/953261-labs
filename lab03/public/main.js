// 953261 Lab 3 — the page. This file runs in the BROWSER only (open http://localhost:3000).
// type="module" in index.html means: it can import, and it runs after the HTML is ready.
// Open DevTools (F12): Console shows your errors, Network shows every fetch.
import { getPageData, getWeather } from "/src/api.js";
import { menuList, filterMenu } from "/src/render.js";

// Find the elements once. querySelector returns null if nothing matches: check the id in index.html.
const shopName = document.querySelector("#shop-name");
const shopInfo = document.querySelector("#shop-info");
const status = document.querySelector("#status");
const list = document.querySelector("#menu");
const buttons = document.querySelectorAll(".filters button");
const weather = document.querySelector("#weather");

let menu = []; // filled after the fetch, used again by every click

// Given: draw the cards for one category
function showMenu(category) {
  list.innerHTML = menuList(filterMenu(menu, category));
}

async function start() {
  // TODO 1 — show loading text while fetching
  status.textContent = "Loading menu…";

  try {
    // TODO 2 — fetch shop & menu data, update header, and render all cards
    const data = await getPageData();
    shopName.textContent = data.shop.name;
    shopInfo.textContent = `${data.shop.location} · open ${data.shop.hours} · ${data.shop.message}`;

    menu = data.menu;
    showMenu("all");
    status.textContent = "";
  } catch (err) {
    // TODO 3 — display error message and style #status as an error
    status.textContent = `Sorry, the menu could not be loaded (${err.message}). Please try again later.`;
    status.classList.add("error");
  }
}

// TODO 4 — filter menu on button click and update the "active" button class
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    showMenu(button.dataset.category);
  });
});

// TODO 5 (Part D, solo) — fetch Chiang Mai weather separately so a failure won't break the menu
async function loadWeather() {
  try {
    const { temperature, humidity } = await getWeather();
    weather.textContent = `Chiang Mai: ${temperature}°C · ${humidity}% humidity`;
  } catch (err) {
    weather.textContent = "Weather is not available right now.";
  }
}

start();
loadWeather();
