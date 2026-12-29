import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./kiseru.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function kiseru(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "kiseru",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("kiseru and kizami archive", () => {
  it("retains the four earlier entries and separates pipes from tobacco", () => {
    expect(kiseru()).toEqual(
      expect.arrayContaining(["rau-kiseru", "nobe-kiseru", "koiki", "kikyo-kizami"]),
    );
    for (const entry of additions) {
      const tag = entry.kind === "type" ? "煙管" : "刻み";
      expect(kiseru("", [tag])).toContain(entry.id);
      expect(entry.sources.length).toBeGreaterThan(0);
    }
    expect(kiseru("", ["煙管", "刻み"])).toEqual([]);
  });

  it("recognizes readings, variant spellings and full-width search terms", () => {
    expect(kiseru("なたまめ")).toEqual(["kiseru-natamame"]);
    expect(kiseru("らおきせる")).toEqual(["rau-kiseru"]);
    expect(kiseru("ギヤマン")).toEqual(["kiseru-giyaman"]);
    expect(kiseru("もみじ")).toContain("kizami-momiji");
    expect(kiseru("秦野天狗刻煙草")).toEqual(["kizami-hadano-tengu"]);
    for (const term of ["刻み煙草", "きざみたばこ", "ＫＩＺＡＭＩ"]) {
      expect(kiseru(term)).toEqual(kiseru("", ["刻み"]));
    }
  });

  it("combines shape, material and historical record tags", () => {
    expect(kiseru("", ["銀", "分割式"])).toEqual(["kiseru-tsugi"]);
    expect(kiseru("", ["煙管", "ガラス"])).toEqual(["kiseru-giyaman"]);
    expect(kiseru("", ["刻み", "看板"])).toEqual(["kizami-hadano-tengu"]);
    expect(kiseru("", ["定価表", "仕入れ帳"])).toEqual([
      "kizami-fukujuso",
      "kizami-hakubai",
      "kizami-satsuki",
      "kizami-nadeshiko",
    ]);
  });

  it("distinguishes launch years from production and ledger dates", () => {
    const releases = ["fukujuso", "hakubai", "satsuki", "ayame", "hagi", "momiji"];
    expect(kiseru("", ["刻み"], "1904")).toEqual([]);
    expect(kiseru("", ["刻み"], "1905")).toEqual(
      releases.map((name) => "kizami-" + name),
    );
    for (const id of ["kiseru-wakamatsu", "kizami-nadeshiko", "kizami-hadano-tengu"]) {
      expect(kiseru("", [], "1920")).not.toContain(id);
      expect(kiseru("", [], "1920", true)).toContain(id);
    }
  });

  it("keeps a manufacturing stop separate from the end of sales", () => {
    const ended = filterItems(smokingCatalog.items, {
      ...initialFilters,
      category: "kiseru",
      status: "discontinued",
    });
    for (const id of ["kikyo-kizami", "kizami-momiji"]) {
      const entry = ended.find((item) => item.id === id)!;
      expect(entry.discontinuedYear).toBeNull();
      expect(entry.statusSourceIds.length).toBeGreaterThan(0);
    }
    expect(kiseru("もみぢ", [], "1907")).toContain("kizami-momiji");
  });

  it("returns three related records from the same category", () => {
    const { items } = smokingCatalog;
    for (const entry of additions) {
      const item = items.find((candidate) => candidate.id === entry.id)!;
      const related = similarItems(item, items);
      expect(related).toHaveLength(3);
      expect(related.every((other) => other.category === "kiseru")).toBe(true);
      expect(related.some((other) => entry.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
