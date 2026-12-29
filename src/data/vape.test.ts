import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./vape.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function vape(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "vape",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("VAPE archive", () => {
  it("includes the original devices and tank alongside the illustrated additions", () => {
    const ids = vape();
    expect(ids.length).toBeGreaterThanOrEqual(20);
    expect(ids).toEqual(
      expect.arrayContaining([
        "vaporesso-xros4-mini",
        "uwell-caliburn-g3",
        "uwell-caliburn-gk3",
        "aspire-nautilus3s",
      ]),
    );
    for (const item of additions) {
      expect(ids).toContain(item.id);
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
    }
  });

  it("finds aliases, full-width model numbers and kana spellings", () => {
    for (const query of ["ＶＡＰＥ", "ベイプ", "電子タバコ"]) {
      expect(vape(query)).toEqual(vape());
    }
    expect(vape("ＡＲＧＵＳ Ｐ１")).toEqual(["voopoo-argus-p1"]);
    expect(vape("えんでゅら")).toEqual(["innokin-endura-t18"]);
    expect(vape("L200")).toEqual(vape("Aegis Legend 2"));
  });

  it("combines form and feature tags without mixing in tobacco pipes", () => {
    expect(vape("", ["ポッド"])).toContain("uwell-caliburn-gk3");
    expect(vape("", ["ポッド", "基板"])).toEqual(["voopoo-argus-p1"]);
    expect(vape("", ["ボックス型", "有機EL"])).toEqual([
      "joyetech-egrip-oled",
      "joyetech-evic-vt",
    ]);
    expect(vape("", ["ペン型", "充電ケース"])).toEqual(["joyetech-eroll-mac"]);
    expect(vape("", ["パイプ型"])).toEqual(["smok-guardian-pipe-iii"]);
    expect(vape("", ["パイプ型", "ペン型"])).toEqual([]);
    expect(
      filterItems(smokingCatalog.items, {
        ...initialFilters,
        category: "pipe",
        query: "Guardian Pipe III",
      }),
    ).toEqual([]);
  });

  it("uses debut years and excludes dates for related products and publications", () => {
    for (const item of additions) {
      if (item.introducedYear !== null) {
        expect(vape("", [], String(item.introducedYear - 1))).not.toContain(item.id);
        expect(vape("", [], String(item.introducedYear))).toContain(item.id);
      }
    }
    for (const id of ["smok-novo-2", "joyetech-egrip-oled", "geekvape-aegis-legend-2"]) {
      expect(vape("", [], "2025")).not.toContain(id);
      expect(vape("", [], "2025", true)).toContain(id);
    }
  });

  it("keeps related items within the VAPE collection", () => {
    const { items } = smokingCatalog;
    for (const entry of additions) {
      const item = items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === "vape")).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
