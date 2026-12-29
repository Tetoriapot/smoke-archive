import { describe, expect, it } from "vitest";
import { armsCatalog, items, smokingCatalog } from "../data";
import {
  existsInYear,
  filterItems,
  initialFilters,
  normalize,
  randomItem,
  shouldSearchAll,
  similarItems,
} from "./catalog";
describe("catalog search and history", () => {
  it.each([
    ["るがー Ｐ０８", smokingCatalog, true],
    ["せぶんすたー", armsCatalog, true],
    ["昭和", armsCatalog, false],
    ["存在しない資料XYZ", smokingCatalog, false],
  ] as const)("decides whether to search all for %s", (query, selected, expected) => {
    const filters = { ...initialFilters, query };
    const selectedCount = filterItems(selected.items, filters).length;
    const totalCount = filterItems(items, filters).length;
    expect(shouldSearchAll(selectedCount, totalCount)).toBe(expected);
  });
  it("searches both catalogs together and keeps each catalog's filters", () => {
    for (const query of ["せぶんすたー", "るがー Ｐ０８", "防犯 ぶざー", "昭和"]) {
      const filters = { ...initialFilters, query };
      const smoking = filterItems(smokingCatalog.items, filters);
      const arms = filterItems(armsCatalog.items, filters);
      expect(filterItems(items, filters)).toEqual([...smoking, ...arms]);
    }
    const results = filterItems(items, { ...initialFilters, query: "昭和" });
    expect(results.map((item) => item.id)).toEqual(
      expect.arrayContaining(["seven-stars", "walther-ppk"]),
    );
    const tagged = filterItems(items, { ...initialFilters, tags: ["江戸", "捕物"], query: "じって" });
    expect(tagged.map((item) => item.id)).toEqual(["jitte"]);
  });
  it("finds guns and protection by aliases, model numbers and tags", () => {
    const search = (query: string, tags: string[] = []) =>
      filterItems(armsCatalog.items, { ...initialFilters, query, tags }).map((i) => i.id);
    expect(search("るがー Ｐ０８")).toEqual(["luger-p08"]);
    expect(search("じって", ["江戸", "捕物"])).toEqual(["jitte"]);
    expect(search("防犯 ぶざー")).toEqual([
      "raymay-ebb141", "sonic-gs120", "asmix-ge073p",
    ]);
    expect(search("防犯 ぶざー ＥＢＢ１４１")).toEqual(["raymay-ebb141"]);
    expect(search("護身具")).toHaveLength(24);
    expect(search("セブンスター")).toEqual([]);
  });
  it("distinguishes a service date from a museum specimen date", () => {
    const search = (year: string, includeUnknown = false) =>
      filterItems(armsCatalog.items, { ...initialFilters, year, includeUnknown }).map((i) => i.id);
    expect(search("1910")).not.toContain("colt-m1911");
    expect(search("1911")).toContain("colt-m1911");
    expect(search("1911")).not.toContain("boutet-flintlock");
    expect(search("1911", true)).toContain("boutet-flintlock");
  });
  it("normalizes width, case, and kana", () => {
    expect(normalize("ＭＥＶＩＵＳ")).toBe("mevius");
    expect(normalize("セブンスター")).toBe(normalize("せぶんすたー"));
  });
  it("finds Japanese and English names", () => {
    expect(
      filterItems(items, { ...initialFilters, query: "せぶんすたー" }).map(
        (x) => x.id,
      ),
    ).toContain("seven-stars");
    expect(
      filterItems(items, { ...initialFilters, query: "ＭＥＶＩＵＳ" }).map(
        (x) => x.id,
      ),
    ).toContain("mevius");
  });
  it("requires the selected category and every selected tag", () => {
    const item = items.find((x) => x.id === "seven-stars")!;
    const pool = [
      item,
      { ...item, tags: item.tags.slice(0, 1) },
      { ...item, category: "pipe" as const },
    ];
    expect(
      filterItems(pool, {
        ...initialFilters,
        category: "cigarette",
        tags: item.tags.slice(0, 2),
      }),
    ).toEqual([item]);
  });
  it("does not match an unknown search", () =>
    expect(
      filterItems(items, {
        ...initialFilters,
        query: "存在しない資料ABCDEFGHI",
      }),
    ).toEqual([]));
  it("includes launch year and excludes earlier years", () => {
    const item = items.find((x) => x.id === "mevius")!;
    expect(existsInYear(item, 2012)).toBe(false);
    expect(existsInYear(item, 2013)).toBe(true);
  });
  it("excludes unknown dates unless requested", () => {
    const item = items.find((x) => x.introducedYear === null)!;
    expect(existsInYear(item, 1950)).toBe(false);
    expect(existsInYear(item, 1950, true)).toBe(true);
  });
  it("excludes ended items even when their introduction is unknown", () => {
    const item = { ...items[0], introducedYear: null, discontinuedYear: 1979 };
    expect(existsInYear(item, 1980, true)).toBe(false);
  });
  it("honors discontinued year boundary", () => {
    const item = { ...items[0], introducedYear: 1950, discontinuedYear: 1979 };
    expect(existsInYear(item, 1979)).toBe(true);
    expect(existsInYear(item, 1980)).toBe(false);
  });
  it("filters status without fabricating current items", () =>
    expect(
      filterItems(items, { ...initialFilters, status: "discontinued" }).every(
        (i) => i.status === "discontinued",
      ),
    ).toBe(true));
});
describe("catalog selection", () => {
  it("does not suggest an item as similar to itself", () =>
    expect(
      similarItems(items[0], items).every((x) => x.id !== items[0].id),
    ).toBe(true));
  it("random selection handles an empty set and avoids repeat", () => {
    expect(randomItem([])).toBeUndefined();
    expect(randomItem([items[0]], items[0].id)).toBe(items[0]);
    expect(randomItem(items, items[0].id)?.id).not.toBe(items[0].id);
  });
});
