import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import packs from "./cigarette-packs.json";
import ashtrays from "./ashtrays.json";
import { filterItems, initialFilters, similarItems, type Filters } from "../lib/catalog";

function find(category: "cigarette" | "ashtray", query = "", filters: Partial<Filters> = {}) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category,
    query,
    ...filters,
  }).map((item) => item.id);
}

describe("cigarette packs and ashtrays", () => {
  it("keeps the original cigarettes searchable under every spelling", () => {
    const ids = find("cigarette");
    expect(ids).toHaveLength(103);
    expect(ids).toContain("seven-stars");
    expect(ids).toContain("cig-murai-hero");
    for (const query of ["紙巻きたばこ", "紙巻タバコ", "紙巻煙草", "紙巻き煙草", "ＣＩＧＡＲＥＴＴＥＳ"]) {
      expect(find("cigarette", query)).toEqual(ids);
    }
    expect(find("cigarette", "紙巻煙草 ひびき")).toEqual(["cig-hibiki"]);
  });

  it("finds Japanese historical packs and overseas examples", () => {
    expect(find("cigarette", "", { tags: ["沖縄限定", "金文字"] })).toEqual(["cig-okinawa-hi-tone"]);
    expect(find("cigarette", "", { tags: ["口付", "杉浦非水"] })).toEqual(["cig-minori", "cig-hibiki"]);
    expect(find("cigarette", "ＣＲＡＶＥＮ 黒猫")).toEqual(["cig-craven-a"]);
    expect(find("cigarette", "くれてっく 丁子")).toEqual([
      "cig-gudang-international", "cig-dji-sam-soe", "cig-sampoerna-a-mild",
    ]);
    expect(find("cigarette", "くれてっく 丁子 ガラム")).toEqual(["cig-gudang-international"]);
  });

  it("separates first appearance, sale end and the date of a surviving pack", () => {
    for (const [term, id, year] of [
      ["やちよ", "cig-yachiyo", 1915], ["ひびき", "cig-hibiki", 1932],
      ["ひかり", "cig-hikari", 1936], ["バイオレット", "cig-okinawa-violet", 1959],
    ] as const) {
      expect(find("cigarette", term, { year: String(year - 1) })).not.toContain(id);
      expect(find("cigarette", term, { year: String(year) })).toContain(id);
    }
    expect(find("cigarette", "Hi-tone", { year: "2011", includeUnknown: true })).toContain("cig-okinawa-hi-tone");
    expect(find("cigarette", "Hi-tone", { year: "2012", includeUnknown: true })).toEqual([]);
    expect(find("cigarette", "Egyptian Blend", { year: "1912" })).toEqual([]);
    expect(packs.find((item) => item.id === "cig-okinawa-violet")).toMatchObject({
      discontinuedYear: null, status: "discontinued",
    });
  });

  it("filters ashtrays by form, use and material", () => {
    const ids = find("ashtray");
    expect(ids).toHaveLength(16);
    for (const term of ["灰皿", "はいざら", "アッシュトレイ", "ＡＳＨＴＲＡＹ"]) {
      expect(find("ashtray", term)).toEqual(ids);
    }
    expect(find("ashtray", "", { tags: ["携帯灰皿", "アルミ"] })).toHaveLength(2);
    expect(find("ashtray", "", { tags: ["卓上", "ガラス"] })).toHaveLength(4);
    expect(find("ashtray", "組み灰皿")).toHaveLength(2);
    expect(find("ashtray", "ＦＭＲ５０００ コンパス")).toEqual(["ashtray-field-max"]);
    expect(find("ashtray", "", { tags: ["携帯灰皿", "卓上"] })).toEqual([]);
  });

  it("never assigns a collection or series date to an ashtray model", () => {
    for (const query of ["彩雲", "シリンダライン", "タイヤ型"]) {
      expect(find("ashtray", query, { year: "1999" })).toEqual([]);
      expect(find("ashtray", query, { year: "1999", includeUnknown: true })).toHaveLength(1);
    }
  });

  it("links each new description to sources and three related entries", () => {
    for (const record of [...packs, ...ashtrays]) {
      expect(record.facts.history.sourceIds.length).toBeGreaterThan(0);
      expect(record.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      const item = smokingCatalog.items.find((candidate) => candidate.id === record.id)!;
      const related = similarItems(item, smokingCatalog.items);
      expect(new Set(related.map((other) => other.id)).size).toBe(3);
      expect(related.every((other) => other.category === record.category)).toBe(true);
      expect(related.some((other) => record.relatedIds.includes(other.id))).toBe(true);
    }
  });
});
