import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./shisha.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function shisha(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "shisha",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("shisha archive", () => {
  it("keeps the existing equipment and flavors alongside the new records", () => {
    const ids = shisha();
    expect(ids.length).toBeGreaterThanOrEqual(20);
    expect(ids).toEqual(
      expect.arrayContaining([
        "al-fakher-two-apples",
        "al-fakher-mint",
        "kaloud-lotus-i-plus",
        "wookah-mini-smooth-oak",
      ]),
    );
    for (const item of additions) {
      expect(ids).toContain(item.id);
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
    }
  });

  it("finds models in full-width Latin letters and unifies alternate names", () => {
    expect(shisha("ＭＹＡ ２６３")).toContain("mya-qt-263");
    expect(shisha("くらうどまいくろ")).toContain("shishabucks-cloud-micro");
    for (const query of ["White Peach", "Hola Peaches", "ほわいとぴーち"]) {
      expect(shisha(query)).toEqual(["fumari-white-peach"]);
    }
  });

  it("combines material and flavor tags within the category", () => {
    expect(shisha("", ["本体", "小型"])).toEqual(
      expect.arrayContaining(["wookah-mini-smooth-oak", "mya-qt-263", "shishabucks-cloud-micro"]),
    );
    expect(shisha("", ["ミント"])).toContain("al-fakher-mint");
    expect(shisha("", ["水入れ", "ガラス"])).toEqual(
      expect.arrayContaining(["huqqa-cobalt-poppies", "huqqa-silver-beads"]),
    );
    expect(shisha("", ["水入れ", "ガラス"])).not.toContain("huqqa-bidri-roses");
    expect(shisha("", ["柑橘", "ミント"])).toEqual(["al-fakher-lemon-mint"]);
    expect(shisha("", ["フレーバー", "水入れ"])).toEqual([]);
  });

  it("uses the documented debut and excludes object and packaging dates", () => {
    expect(shisha("", [], "2024")).not.toContain("wookah-xxl");
    expect(shisha("", [], "2025")).toContain("wookah-xxl");
    for (const id of ["huqqa-cobalt-poppies", "fumari-spiced-chai"]) {
      expect(shisha("", [], "2025")).not.toContain(id);
      expect(shisha("", [], "2025", true)).toContain(id);
    }
  });

  it("attributes flavor notes and links the new items to related shisha entries", () => {
    const { items } = smokingCatalog;
    for (const entry of additions) {
      if (entry.tags.includes("フレーバー")) {
        expect(entry.facts.aroma.confidence).toBe("attributed");
        expect(entry.facts.aroma.sourceIds.length).toBeGreaterThan(0);
      }
      const item = items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === "shisha")).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
