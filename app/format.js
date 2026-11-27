// Formatting helpers: prices, discounts and check times, shared by the list
// and detail views so both pages print the same numbers.

export function formatPrice(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function discountPercent(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function savingsAmount(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function formatChecked(iso) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";
}

export function verdictLabel(v) {
  if (v === "new-low") return "NEW LOW";
  if (v === "strong") return "STRONG PRICE";
  return "ROUTINE SALE";
}

export function verdictClass(v) {
  if (v === "new-low") return "verdict-new-low";
  if (v === "strong") return "verdict-strong";
  return "verdict-routine";
}
