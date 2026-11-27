// Bargain Beacon: the deal finder in the browser. Hash routes:
//
//   #/              the deal list, with search and filters
//   #/deal/<id>     one deal, with its full evidence
//
// The list keeps its filter state in memory and re-renders on every change.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, checkedAt } from "./data.js";
import { applyFilters, countByVerdict } from "./filters.js";
import { listPage, dealPage, missingPage } from "./views.js";
import { formatChecked } from "./format.js";

const app = document.getElementById("app");
const stats = document.getElementById("stats");

const state = { query: "", category: "all", store: "all", minOff: "0", sort: "discount" };

// A list link may carry its filters, so a filtered view is shareable:
// #/?category=Audio&store=Amazon&minOff=40&sort=new-low&query=airpods
function readFilterParams() {
  const hash = location.hash;
  if (!hash.startsWith("#/?")) return;
  const params = new URLSearchParams(hash.slice(3));
  const q = params.get("query");
  if (q !== null) state.query = q;
  const category = params.get("category");
  if (category !== null) state.category = category;
  const store = params.get("store");
  if (store !== null) state.store = store;
  const minOff = params.get("minOff");
  if (minOff !== null) state.minOff = minOff;
  const sort = params.get("sort");
  if (sort !== null) state.sort = sort;
}

function renderStats() {
  const counts = countByVerdict(deals);
  const stores = [...new Set(deals.map((d) => d.store))].length;
  const cats = [...new Set(deals.map((d) => d.category))].length;
  stats.innerHTML = `<strong>${deals.length} deals</strong> &middot; ${stores} stores &middot; ${cats} categories &middot; ${counts["new-low"]} new lows &middot; prices checked ${formatChecked(checkedAt)}`;
}

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(shown, deals.length, state);
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minOff = document.getElementById("minOff");
  const sort = document.getElementById("sort");
  q.addEventListener("input", () => { state.query = q.value; renderListKeepFocus(); });
  category.addEventListener("change", () => { state.category = category.value; renderList(); });
  store.addEventListener("change", () => { state.store = store.value; renderList(); });
  minOff.addEventListener("change", () => { state.minOff = minOff.value; renderList(); });
  sort.addEventListener("change", () => { state.sort = sort.value; renderList(); });
  document.title = "Bargain Beacon — Black Friday deal finder";
}

function renderListKeepFocus() {
  const pos = document.getElementById("q").selectionStart;
  renderList();
  const q = document.getElementById("q");
  q.focus();
  q.setSelectionRange(pos, pos);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    readFilterParams();
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

renderStats();
window.addEventListener("hashchange", render);
render();
