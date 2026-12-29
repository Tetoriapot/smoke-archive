import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./rolling-tobacco.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function ryo(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "ryo",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("roll-your-own tobacco archive", () => {
  it("places hand rolling tobacco in its own category, distinct from hand-rolled cigars", () => {
    const ids = ryo();
    expect(ids).toEqual(additions.map((entry) => entry.id));
    expect(ids.length).toBeGreaterThanOrEqual(20);
    for (const category of ["cigar", "kiseru"] as const) {
      const entries = filterItems(smokingCatalog.items, { ...initialFilters, category });
      expect(entries.length).toBeGreaterThan(0);
      expect(entries.some((entry) => ids.includes(entry.id))).toBe(false);
    }
  });

  it("matches kana, alternate spellings and wide Latin characters", () => {
    for (const query of ["手巻きたばこ", "手巻煙草", "てまきたばこ", "シャグ", "ＲＹＯ", "roll your own"]) {
      expect(ryo(query)).toEqual(ryo());
    }
    expect(ryo("ぷえぶろ ブルー")).toEqual(["ryo-pueblo-blue"]);
    expect(ryo("チョイスカフェ")).toEqual(["ryo-choice-cafe"]);
    expect(ryo("ＣＡＦＥ ＣＨＯＩＣＥ")).toEqual(["ryo-choice-cafe"]);
    expect(ryo("アークロイヤル ラタキア")).toEqual(["ryo-ark-latakia"]);
    expect(ryo("ノーネーム")).toEqual(["ryo-for-people-organic"]);
  });

  it("groups different package sizes under one product", () => {
    expect(ryo("プエブロ", ["パウチ", "円筒形"])).toEqual([
      "ryo-pueblo-natural",
      "ryo-pueblo-blue",
    ]);
    expect(ryo("プエブロ", ["30g"])).toHaveLength(4);
    expect(ryo("プエブロ", ["100g"])).toHaveLength(2);
    expect(ryo("", ["ウルグアイ", "パウチ"])).toHaveLength(4);
    expect(ryo("", ["ウルグアイ", "円筒形"])).toEqual([]);
  });

  it("filters by blend and keeps attributed descriptions separate", () => {
    expect(ryo("", ["ケンタッキー", "シルクカット"])).toEqual(["ryo-django-aromatique"]);
    expect(ryo("チョイス", ["果実"])).toEqual(["ryo-choice-cherry", "ryo-choice-apple"]);
    for (const item of additions) {
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      if (item.facts.aroma.sourceIds.length) {
        expect(item.facts.aroma.confidence).toBe("attributed");
      }
    }
  });

  it("does not use the parent brand, museum specimen or notice year as launch year", () => {
    expect(ryo("アンバーリーフ", [], "1990")).toEqual([]);
    expect(ryo("アンバーリーフ", [], "1991")).toEqual(["ryo-amber-leaf"]);
    expect(ryo("イエロー", [], "2008")).toEqual([]);
    expect(ryo("イエロー", [], "2009")).toEqual(["ryo-golden-virginia-yellow"]);
    for (const name of ["ドラム", "プエブロ", "アークローヤル"]) {
      expect(ryo(name, [], "2024")).toEqual([]);
      expect(ryo(name, [], "2024", true)).toEqual(ryo(name));
    }
  });

  it("links to other hand rolling records", () => {
    const { items } = smokingCatalog;
    for (const entry of additions) {
      const item = items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === "ryo")).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
