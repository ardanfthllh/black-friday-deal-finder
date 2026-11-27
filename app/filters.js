// Search, filter and sort for the deal board. Pure functions over the
// deal list, so the list page and the filtered views share one path.

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  const min = Number(f.min || 0);
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.blurb}`.toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    if (discountOf(d) < min) return false;
    return true;
  });
}

export function applySort(shown, sort) {
  const list = [...shown];
  if (sort === "discount") list.sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
  else if (sort === "price") list.sort((a, b) => a.price - b.price);
  else if (sort === "verdict") {
    const rank = { STRONG: 0, SOLID: 1, MODEST: 2 };
    list.sort((a, b) => (rank[a.verdict] ?? 9) - (rank[b.verdict] ?? 9) || discountOf(b) - discountOf(a));
  } else if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "ending") list.sort((a, b) => a.ends.localeCompare(b.ends));
  return list;
}
