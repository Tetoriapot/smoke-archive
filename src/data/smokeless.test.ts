import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./smokeless.json";
import { filterItems, initialFilters, similarItems, type Filters } from "../lib/catalog";

function find(category: "snuff" | "chew", query = "", filters: Partial<Filters> = {}) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category,
    query,
    ...filters,
  }).map((item) => item.id);
}

describe("smokeless tobacco archive", () => {
  it("keeps snuff, snus and chewing tobacco distinct", () => {
    expect(find("snuff")).toHaveLength(12);
    expect(find("chew")).toHaveLength(12);
    expect(find("snuff", "鼻用")).toHaveLength(6);
    expect(find("snuff", "口腔用")).toEqual(find("snuff", "ＳＮＵＳ"));
    expect(find("snuff", "すぬーす")).toHaveLength(6);
    expect(find("chew", "スヌース")).toEqual([]);
    expect(find("snuff", "無煙たばこ")).toEqual(find("snuff"));
    expect(find("chew", "無煙たばこ")).toEqual(find("chew"));
  });

  it("supports Japanese spellings, ASCII variants, and former names", () => {
    for (const term of ["嗅ぎたばこ", "かぎタバコ", "嗅煙草"]) {
      expect(find("snuff", term)).toEqual(find("snuff"));
    }
    for (const term of ["噛みたばこ", "かみたばこ", "噛煙草", "chewing tobacco"]) {
      expect(find("chew", term)).toEqual(find("chew"));
    }
    expect(find("snuff", "goteborgs rape")).toEqual(["snus-goteborgs-rape"]);
    expect(find("snuff", "gawith apricot")).toEqual(["snuff-gawith-original"]);
    expect(find("snuff", "suedfrucht")).toEqual(["snuff-schmalzler-sf"]);
    expect(find("snuff", "ＤＯＰＰＥＬＡＲＯＭＡ")).toEqual(["snuff-schmalzler-d"]);
    for (const term of ["レッドマン", "Red Man", "America's Best"]) {
      expect(find("chew", term)).toEqual(["chew-americas-best"]);
    }
  });

  it("distinguishes packaging and leaf forms with combined tags", () => {
    expect(find("snuff", "", { tags: ["鼻用", "シュマルツラー"] })).toEqual([
      "snuff-schmalzler-d", "snuff-schmalzler-sf",
    ]);
    expect(find("snuff", "", { tags: ["口腔用", "日本"] })).toEqual([
      "snus-zero-spice", "snus-zero-black-menthol",
    ]);
    expect(find("chew", "", { tags: ["ルーズリーフ"] })).toHaveLength(6);
    expect(find("chew", "", { tags: ["ツイスト"] })).toHaveLength(2);
    expect(find("chew", "", { tags: ["プラグ"] })).toHaveLength(4);
    expect(find("chew", "", { tags: ["プラグ", "木箱"] })).toEqual(["chew-star", "chew-climax"]);
    expect(find("chew", "", { tags: ["ツイスト", "木箱"] })).toEqual([]);
  });

  it("keeps launch dates distinct from recipes, acquisitions, objects and renaming", () => {
    for (const [category, query, year] of [
      ["snuff", "Gletscherprise", 1971],
      ["snuff", "Ettan", 1822], ["snuff", "ゼロスタイル", 2019],
      ["chew", "レッドマン", 1904], ["chew", "Taylor's", 1986],
    ] as const) {
      expect(find(category, query, { year: String(year - 1) })).toEqual([]);
      expect(find(category, query, { year: String(year) })).toEqual(find(category, query));
    }
    for (const query of ["ツイスト", "木箱"]) {
      expect(find("chew", query, { year: "2000" })).toEqual([]);
      expect(find("chew", query, { year: "2000", includeUnknown: true })).toEqual(find("chew", query));
    }
    expect(find("snuff", "General", { year: "2026" })).toEqual([]);
  });

  it("sources descriptions and attributes sensory claims", () => {
    for (const item of additions) {
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      expect(item.facts.history.sourceIds.length).toBeGreaterThan(0);
      if (item.facts.aroma.sourceIds.length) expect(item.facts.aroma.confidence).toBe("attributed");
      expect(item.sources.every((s) => !/\/(shop|cart|checkout)\b/.test(s.url))).toBe(true);
    }
  });

  it("shows three related entries from the same category", () => {
    for (const entry of additions) {
      const item = smokingCatalog.items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, smokingCatalog.items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === entry.category)).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
