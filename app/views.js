// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page. The list shows every deal as a card; a deal page
// shows one deal with its full evidence and any cheaper listing elsewhere.

import { formatPrice, discountPercent, savingsAmount, formatChecked, verdictLabel, verdictClass } from "./format.js";
import { categories, stores } from "./data.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function dealCard(d) {
  const off = discountPercent(d);
  const also = d.alsoAt && d.alsoAt.length
    ? `<p class="also">Also at ${escape(d.alsoAt[0].store)} for ${formatPrice(d.alsoAt[0].price)} — ${formatPrice(d.price)} here is ${formatPrice(d.alsoAt[0].price - d.price)} less.</p>`
    : "";
  return `<article class="card">
  <p class="verdict-row"><span class="verdict ${verdictClass(d.verdict)}">${verdictLabel(d.verdict)}</span><span class="off">${off}% off</span></p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price"><strong>${formatPrice(d.price)}</strong> <s>${formatPrice(d.was)}</s> <span class="save">save ${formatPrice(savingsAmount(d))}</span></p>
  ${also}
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${formatChecked(d.checked)} &middot; read in ${escape(d.source)}</p>
  <p class="actions"><a class="store-link" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rsaquo;</a> <a href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function toolbar(state) {
  const catOptions = ["all", ...categories].map((c) => `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${c === "all" ? "All categories" : escape(c)}</option>`).join("");
  const storeOptions = ["all", ...stores].map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${s === "all" ? "All stores" : escape(s)}</option>`).join("");
  const offOptions = [["0", "Any discount"], ["25", "25% off or more"], ["40", "40% off or more"], ["50", "50% off or more"]]
    .map(([v, label]) => `<option value="${v}"${String(state.minOff) === v ? " selected" : ""}>${label}</option>`).join("");
  const sortOptions = [["discount", "Biggest discount first"], ["new-low", "New lows first"], ["savings", "Biggest saving ($) first"], ["price-asc", "Lowest price first"], ["price-desc", "Highest price first"]]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${label}</option>`).join("");
  return `<section class="toolbar" aria-label="Search and filters">
  <label class="search">Search <input id="q" type="search" value="${escape(state.query)}" placeholder="Headphones, TV, LEGO&hellip;" autocomplete="off"></label>
  <label>Category <select id="category">${catOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="minOff">${offOptions}</select></label>
  <label>Sort <select id="sort">${sortOptions}</select></label>
</section>`;
}

export function listPage(shown, total, state) {
  const cards = shown.length ? shown.map(dealCard).join("\n") : '<p class="empty">No deal matches those filters. Clear the search or widen a filter.</p>';
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${total} checked deals</p>
${toolbar(state)}
<div class="grid">${cards}</div>
<section class="legend">
  <h2>How to read a deal</h2>
  <p><span class="verdict verdict-new-low">NEW LOW</span> — the cheapest price the trackers have ever seen for it. <span class="verdict verdict-strong">STRONG PRICE</span> — a deep cut, close to its best ever. <span class="verdict verdict-routine">ROUTINE SALE</span> — a real discount, but a small or usual one. Every deal names when its price was checked and where it was read.</p>
</section>`;
}

export function dealPage(d) {
  const off = discountPercent(d);
  const also = d.alsoAt && d.alsoAt.length
    ? `<dt>Same product elsewhere</dt><dd>${escape(d.alsoAt[0].store)}: ${formatPrice(d.alsoAt[0].price)} — this listing is ${formatPrice(d.alsoAt[0].price - d.price)} cheaper.</dd>`
    : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<p class="verdict-row"><span class="verdict ${verdictClass(d.verdict)}">${verdictLabel(d.verdict)}</span><span class="off">${off}% off</span></p>
<h1>${escape(d.title)}</h1>
<p class="price big"><strong>${formatPrice(d.price)}</strong> <s>${formatPrice(d.was)}</s> <span class="save">save ${formatPrice(savingsAmount(d))} (${off}% off)</span></p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Checked</dt><dd>${formatChecked(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
  <dt>Why this verdict</dt><dd>${escape(d.evidence)}</dd>
  ${also}
</dl>
<p class="actions"><a class="store-link" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rsaquo;</a></p>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
