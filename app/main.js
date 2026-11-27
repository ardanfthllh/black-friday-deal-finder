// DealHound wiring: hash routes, controls and live filtering.
//
//   #/            the board, with search and filters
//   #/top/<min>   the board pre-filtered to deals at least <min>% off
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { applyFilters, applySort, categoriesOf, discountOf, storesOf } from "./filters.js";
import { card, dealPage, missingPage } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "", store: "", verdict: "", min: 0, sort: "discount" };

function option(value, label, selected) {
  return `<option value="${value}"${selected ? " selected" : ""}>${label}</option>`;
}

function controlsHtml() {
  const cats = categoriesOf(deals).map((c) => option(c, c, state.category === c)).join("");
  const stores = storesOf(deals).map((s) => option(s, s, state.store === s)).join("");
  return `<div class="controls">
  <label>Search<input type="search" id="q" placeholder="Try “VPN” or “lifetime”" value="${state.q}"></label>
  <label>Category<select id="category"><option value="">All categories</option>${cats}</select></label>
  <label>Store<select id="store"><option value="">All stores</option>${stores}</select></label>
  <label>Verdict<select id="verdict">
    <option value="">Any verdict</option>
    ${option("STRONG", "Strong deals", state.verdict === "STRONG")}
    ${option("SOLID", "Solid deals", state.verdict === "SOLID")}
  </select></label>
  <label>At least<select id="min">
    ${option("0", "Any discount", state.min === 0)}
    ${option("30", "30% off or more", state.min === 30)}
    ${option("50", "50% off or more", state.min === 50)}
    ${option("60", "60% off or more", state.min === 60)}
  </select></label>
  <label>Sort by<select id="sort">
    ${option("discount", "Biggest discount", state.sort === "discount")}
    ${option("price", "Lowest price", state.sort === "price")}
    ${option("verdict", "Best verdict", state.sort === "verdict")}
    ${option("name", "Name A–Z", state.sort === "name")}
  </select></label>
</div>`;
}

function countLine(shown) {
  const strong = shown.filter((d) => d.verdict === "STRONG").length;
  return `Showing ${shown.length} of ${deals.length} deals${strong ? ` · ${strong} strong` : ""}.`;
}

function updateList() {
  const shown = applySort(applyFilters(deals, state), state.sort);
  const list = app.querySelector(".deals");
  const count = app.querySelector(".count");
  if (list) list.innerHTML = shown.length ? shown.map(card).join("") : '<li class="empty">Nothing on the board matches. Try a wider search or a lower discount.</li>';
  if (count) count.textContent = countLine(shown);
}

function renderBoard() {
  document.title = "DealHound — Black Friday Deal Finder";
  app.innerHTML = `<h1>Black Friday &amp; Cyber Monday deals</h1>
<p class="sub">${deals.length} real deals, checked 27 Nov 2026. Search, filter and sort — every card shows the sale price, the usual price and when it was checked.</p>
${controlsHtml()}
<p class="count"></p>
<ul class="deals"></ul>`;
  app.querySelector("#q").addEventListener("input", (e) => { state.q = e.target.value; updateList(); });
  for (const id of ["category", "store", "verdict", "min", "sort"]) {
    app.querySelector(`#${id}`).addEventListener("change", (e) => {
      state[id] = id === "min" ? Number(e.target.value) : e.target.value;
      updateList();
    });
  }
  updateList();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  const topMatch = hash.match(/^#\/top\/(\d+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    if (topMatch) state.min = Number(topMatch[1]);
    else if (!hash.startsWith("#/top/")) state.min = 0;
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
