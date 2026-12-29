import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./lighters-matches.json";
import { filterItems, initialFilters, similarItems, type Filters } from "../lib/catalog";

function find(category: "lighter" | "match" | "all", query = "", filters: Partial<Filters> = {}) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category,
    query,
    ...filters,
  }).map((item) => item.id);
}

describe("lighters and matches", () => {
  it("groups the two categories under a shared search term", () => {
    expect(find("lighter")).toHaveLength(12);
    expect(find("match")).toHaveLength(12);
    expect(find("all", "点火具")).toEqual([...find("lighter"), ...find("match")]);
    expect(find("match", "燐寸")).toEqual(find("match"));
    expect(find("lighter", "らいたー")).toEqual(find("lighter"));
  });

  it("finds brand names, kana and English spellings", () => {
    expect(find("lighter", "ＺＩＰＰＯ")).toEqual(find("lighter", "じっぽー"));
    expect(find("lighter", "ジッポ パイプ用")).toEqual(["lighter-zippo-pipe"]);
    expect(find("lighter", "ロンソン")).toHaveLength(3);
    expect(find("match", "寝獅子")).toEqual(find("match", "ねじし"));
    expect(find("match", "ｔｈｒｅｅ ｓｔａｒｓ")).toEqual(["match-three-stars"]);
    expect(find("match", "ツバメ")).toEqual(["match-de-zwaluw"]);
  });

  it("combines form, mechanism and design tags", () => {
    expect(find("lighter", "", { tags: ["オイル式", "ロンソン"] })).toHaveLength(2);
    expect(find("lighter", "", { tags: ["卓上", "アクリル"] })).toEqual(["lighter-dunhill-aquarium"]);
    expect(find("lighter", "", { tags: ["充電式", "USB"] })).toEqual(["lighter-zippo-arc"]);
    expect(find("match", "", { tags: ["明治", "燐票"] })).toHaveLength(2);
    expect(find("match", "", { tags: ["広告マッチ", "紙軸"] })).toEqual(["match-paper-book"]);
    expect(find("match", "", { tags: ["紙軸", "木軸"] })).toEqual([]);
  });

  it("distinguishes launch from trademark, specimen and import dates", () => {
    for (const [category, query, year] of [
      ["lighter", "Banjo", 1927], ["lighter", "Rollagas", 1956],
      ["lighter", "チャッカマン", 1985], ["match", "ウォーカー", 1827],
      ["match", "Solstickan", 1936],
    ] as const) {
      expect(find(category, query, { year: String(year - 1) })).toEqual([]);
      expect(find(category, query, { year: String(year) })).toHaveLength(1);
    }
    for (const query of ["枝桜", "寝獅子", "Three Stars", "Flaming Fusees", "De Zwaluw"]) {
      expect(find("match", query, { year: "1900" })).toEqual([]);
      expect(find("match", query, { year: "1900", includeUnknown: true })).toHaveLength(1);
    }
    expect(find("match", "紙軸", { status: "discontinued" })).toEqual([]);
  });

  it("documents history and appearance without assigning flavors to tools", () => {
    for (const item of additions) {
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      expect(item.facts.history.sourceIds.length).toBeGreaterThan(0);
      expect(item.facts.aroma.confidence).toBe("unverified");
      expect(item.sources.every((s) => !/\/(shop|cart|checkout)\b/.test(s.url))).toBe(true);
    }
  });

  it("shows three distinct related entries from the same category", () => {
    for (const entry of additions) {
      const item = smokingCatalog.items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, smokingCatalog.items);
      expect(new Set(related.map((other) => other.id)).size).toBe(3);
      expect(related.every((other) => other.category === entry.category)).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
