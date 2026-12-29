import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./heated.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function heated(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "heated",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("heated tobacco archive", () => {
  it("retains the original devices and documents each addition", () => {
    const ids = heated();
    expect(ids.length).toBeGreaterThanOrEqual(20);
    expect(ids).toEqual(expect.arrayContaining(["ploom-x", "iqos-iluma-i", "glo-hyper"]));
    for (const entry of additions) {
      expect(ids).toContain(entry.id);
      expect(entry.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      expect(entry.dateSourceIds.length).toBeGreaterThan(0);
    }
  });

  it("recognizes kana, full-width text and model names with or without separators", () => {
    for (const query of ["加熱式たばこ", "加熱式煙草", "ＨＴＰ"]) {
      expect(heated(query)).toEqual(heated());
    }
    expect(heated("ぷるーむおーら")).toEqual(["ploom-aura"]);
    expect(heated("ＩＱＯＳ ３ ＤＵＯ")).toEqual(["iqos-3-duo"]);
    expect(heated("イルマアイワン")).toEqual(["iqos-iluma-i-one"]);
    expect(heated("with2")).toEqual(["with-2"]);
    expect(heated("グローハイパーＸ２")).toEqual(["glo-hyper-x2"]);
  });

  it("combines physical features and distinguishes generations", () => {
    expect(heated("", ["一体型", "ブレードレス"])).toEqual([
      "iqos-iluma-one",
      "iqos-iluma-i-one",
    ]);
    expect(heated("", ["カプセル式", "画面付き"])).toEqual([
      "ploom-tech-plus-with",
      "with-2",
    ]);
    expect(heated("", ["前面パネル", "磁石"])).toEqual(["ploom-x-advanced"]);
    expect(heated("", ["分離型", "一体型"])).toEqual([]);
  });

  it("does not substitute stock clearance or consumable dates for a device end year", () => {
    for (const entry of additions) {
      const year = Number(entry.introducedYear);
      expect(heated("", [], String(year - 1))).not.toContain(entry.id);
      expect(heated("", [], String(year))).toContain(entry.id);
    }
    const ended = filterItems(smokingCatalog.items, {
      ...initialFilters,
      category: "heated",
      status: "discontinued",
    });
    for (const id of ["ploom-s", "ploom-tech-plus-with"]) {
      const device = ended.find((item) => item.id === id)!;
      expect(device.discontinuedYear).toBeNull();
      expect(device.statusSourceIds.length).toBeGreaterThan(0);
    }
    expect(heated("", [], "2025")).toContain("iqos-24-plus");
  });

  it("keeps related devices separate from the VAPE catalog", () => {
    const { items } = smokingCatalog;
    for (const entry of additions) {
      const item = items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === "heated")).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
