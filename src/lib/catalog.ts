import type { Category, Item } from "../types";
export const normalize = (text: string) =>
  text
    .normalize("NFKC")
    .toLocaleLowerCase("ja")
    .replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60),
    );
export type Filters = {
  query: string;
  category: Category | "all";
  tags: string[];
  year: string;
  includeUnknown: boolean;
  status: string;
};
export const initialFilters: Filters = {
  query: "",
  category: "all",
  tags: [],
  year: "",
  includeUnknown: false,
  status: "all",
};
const categoryAliases: Partial<Record<Category, string>> = {
  cigar: "葉巻 葉巻たばこ 葉巻煙草 はまき シガー cigars",
  cigarette: "紙巻きたばこ 紙巻たばこ 紙巻き煙草 紙巻煙草 紙巻きシガレット cigarettes",
  ashtray: "灰皿 灰ざら はいざら アシュトレイ アッシュトレイ ashtray ash tray",
};
export function existsInYear(item: Item, year: number, includeUnknown = false) {
  if (item.discontinuedYear !== null && item.discontinuedYear < year)
    return false;
  if (item.introducedYear === null) return includeUnknown;
  return (
    item.introducedYear <= year &&
    (item.discontinuedYear === null || item.discontinuedYear >= year)
  );
}
export function filterItems(items: Item[], filters: Filters) {
  const terms = normalize(filters.query).trim().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = normalize(
      [
        item.name,
        item.originalName,
        item.brand,
        item.subcategory,
        categoryAliases[item.category],
        ...item.tags,
        ...Object.values(item.facts).map((f) => f.text),
        item.creative.summary,
      ].join(" "),
    );
    return (
      terms.every((term) => haystack.includes(term)) &&
      (filters.category === "all" || item.category === filters.category) &&
      filters.tags.every((tag) => item.tags.includes(tag)) &&
      (!filters.year ||
        existsInYear(item, Number(filters.year), filters.includeUnknown)) &&
      (filters.status === "all" || item.status === filters.status)
    );
  });
}
export function shouldSearchAll(selectedCount: number, totalCount: number) {
  return selectedCount === 0 && totalCount > 0;
}
export function similarItems(item: Item, items: Item[]) {
  return items
    .filter((other) => other.id !== item.id)
    .map((other) => ({
      other,
      score:
        (other.category === item.category ? 2 : 0) +
        other.tags.filter((tag) => item.tags.includes(tag)).length +
        (item.relatedIds.includes(other.id) ? 5 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.other);
}
export function randomItem(items: Item[], previousId?: string) {
  const pool =
    items.length > 1 ? items.filter((x) => x.id !== previousId) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}
