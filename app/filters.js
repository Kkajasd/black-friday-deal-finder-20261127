// Filtering and sorting: one pure function over the deal list. Search matches
// title, store and category; the selects narrow by category, store and a
// minimum discount; sort orders the result for the shopper.

import { discountPercent, savingsAmount } from "./format.js";

export function applyFilters(all, state) {
  const q = state.query.trim().toLowerCase();
  const minOff = Number(state.minOff) || 0;
  let shown = all.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountPercent(d) < minOff) return false;
    return true;
  });
  shown = [...shown];
  if (state.sort === "discount") shown.sort((a, b) => discountPercent(b) - discountPercent(a));
  else if (state.sort === "savings") shown.sort((a, b) => savingsAmount(b) - savingsAmount(a));
  else if (state.sort === "price-asc") shown.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") shown.sort((a, b) => b.price - a.price);
  else if (state.sort === "new-low") shown.sort((a, b) => rankVerdict(a.verdict) - rankVerdict(b.verdict) || discountPercent(b) - discountPercent(a));
  return shown;
}

function rankVerdict(v) {
  if (v === "new-low") return 0;
  if (v === "strong") return 1;
  return 2;
}

export function countByVerdict(all) {
  const counts = { "new-low": 0, strong: 0, routine: 0 };
  for (const d of all) counts[d.verdict] = (counts[d.verdict] || 0) + 1;
  return counts;
}
