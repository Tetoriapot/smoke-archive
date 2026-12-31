import { describe, expect, it } from "vitest";
import { items } from ".";
import additions from "./cigars.json";
import products from "./cigar-products.json";
import { filterItems, initialFilters } from "../lib/catalog";

function cigars(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(items, {
    ...initialFilters,
    category: "cigar",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("cigar archive", () => {
  it("includes the original brands and the new records only in the cigar category", () => {
    const ids = cigars();
    expect(ids.length).toBeGreaterThanOrEqual(29);
    expect(ids).toEqual(expect.arrayContaining(["cohiba-cuba", "backwoods"]));
    for (const item of additions) expect(ids).toContain(item.id);
    expect(ids).not.toContain("hi-lite");
  });

  it("lists over 100 distinct cigars with searchable category names", () => {
    const ids = cigars();
    expect(new Set(ids).size).toBeGreaterThanOrEqual(101);
    for (const query of ["葉巻", "はまき", "シガー", "cigars"]) {
      expect(cigars(query)).toEqual(ids);
    }
    expect(cigars("ＲＡＦＡＥＬ ＧＯＮＺＡＬＥＺ")).toContain("cigar-rafael-gonzalez");
    expect(cigars("きんてろ")).toContain("cigar-quintero");
    for (const item of products) {
      expect(ids).toContain(item.id);
      expect(item.relatedIds).toHaveLength(3);
      expect(ids).toEqual(expect.arrayContaining(item.relatedIds));
      expect(item.tags).toContain(item.facts.origin.text);
    }
  });

  it("separates country tags from names and wrapper origin", () => {
    const id = "cigar-zino-nicaragua";
    expect(cigars("ジノ", ["ホンジュラス", "外巻き葉：エクアドル", "ロブスト"])).toContain(id);
    expect(cigars("", ["ニカラグア"])).not.toContain(id);
    expect(cigars("コイーバ", ["キューバ"])).toContain("cohiba-cuba");
    expect(cigars("コイーバ", ["ニカラグア", "ランセロ"])).toEqual(["cigar-cohiba-riviera"]);
  });

  it("finds names in kana, full-width Latin letters and unaccented spelling", () => {
    expect(cigars("くあば")).toContain("cuaba-cuba");
    expect(cigars("ＰＡＤＲＯＮ 1964")).toContain("padron-1964");
    expect(cigars("diplomaticos")).toContain("diplomaticos-cuba");
  });

  it("distinguishes shapes and combines them with other tags", () => {
    expect(cigars("", ["ダブルフィグラド"])).toEqual(
      expect.arrayContaining(["cuaba-cuba", "la-aurora-preferidos"]),
    );
    expect(cigars("", ["ダブルフィグラド", "キューバ"])).not.toContain(
      "la-aurora-preferidos",
    );
    expect(cigars("", ["ボックスプレス"])).toEqual(
      expect.arrayContaining(["padron-1964", "oliva-melanio"]),
    );
  });

  it("does not use the date in a series name as the release year", () => {
    for (const [id, year] of [
      ["padron-1964", 1994],
      ["la-aurora-preferidos", 2003],
      ["oliva-melanio", 2012],
      ["cigar-padron-1926", 2002],
      ["cigar-vegafina-1998-vf52", 2019],
      ["cigar-rey-mundo-reina", 2019],
      ["cigar-villiger-1888-coronita", 2022],
    ] as const) {
      expect(cigars("", [], String(year - 1))).not.toContain(id);
      expect(cigars("", [], String(year))).toContain(id);
    }
  });

  it("keeps registration dates and approximate decades out of the year filter", () => {
    for (const id of [
      "sancho-panza-cuba",
      "diplomaticos-cuba",
      "cigar-juan-lopez",
      "cigar-rafael-gonzalez",
    ]) {
      expect(cigars("", [], "2000")).not.toContain(id);
      expect(cigars("", [], "2000", true)).toContain(id);
    }
  });
});
