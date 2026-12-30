import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import additions from "./cigarette-history.json";
import { filterItems, initialFilters, similarItems, type Filters } from "../lib/catalog";

const cigarettes = smokingCatalog.items.filter((item) => item.category === "cigarette");
const addedIds = new Set(additions.map((item) => item.id));

function find(query = "", filters: Partial<Filters> = {}) {
  return filterItems(cigarettes, { ...initialFilters, query, ...filters }).map((item) => item.id);
}

describe("cigarettes by decade and region", () => {
  it("covers 15 decades and only assigns decade tags to dated entries", () => {
    expect(additions).toHaveLength(48);
    expect(additions.filter((item) => item.tags.includes("海外"))).toHaveLength(32);
    const decades = new Set<string>();
    for (const item of cigarettes) {
      const tags = item.tags.filter((tag) => /^\d{4}年代$/.test(tag));
      if (item.introducedYear === null) {
        expect(tags, item.id).toEqual([]);
      } else {
        const decade = Math.floor(item.introducedYear / 10) * 10 + "年代";
        expect(tags, item.id).toEqual([decade]);
        decades.add(decade);
      }
    }
    expect([...decades].sort()).toEqual(Array.from({ length: 15 }, (_, i) => 1880 + i * 10 + "年代"));
  });

  it("combines the new tags across original and added records", () => {
    expect(find("", { tags: ["海外", "1950年代"] })).toEqual([
      "winston", "salem", "kent", "newport", "cig-tw-shuang-shi",
      "cig-tw-long-life", "cig-smart-export",
    ]);
    expect(find("", { tags: ["韓国", "2000年代"] })).toEqual(["cig-raison", "cig-bohem"]);
    expect(find("", { tags: ["海外", "日本"] })).toEqual([]);
    expect(find("", { tags: ["明治", "缶入り"] })).toContain("cig-airship");
  });

  it("supports local names and alternate scripts", () => {
    expect(find("台湾 雙喜")).toEqual(["cig-tw-shuang-shi"]);
    expect(find("海外 １９９０年代 에쎄")).toEqual(["cig-esse"]);
    expect(find("ＥＲＮＴＥ２３ ドイツ")).toEqual(["cig-ernte-23"]);
    expect(find("さんらいす")).toContain("cig-sun-rice");
    expect(find("ブラジル Hollywood")).toEqual(["cig-hollywood-br"]);
  });

  it("counts each cigarette once and combines place, period and packaging", () => {
    const domestic = find("", { tags: ["日本"] });
    const overseas = find("", { tags: ["海外"] });
    expect(domestic).toHaveLength(44);
    expect(overseas).toHaveLength(59);
    expect(new Set([...domestic, ...overseas])).toEqual(new Set(find()));
    expect(cigarettes.filter((item) => item.introducedYear !== null)).toHaveLength(89);
    expect(find("", { tags: ["日本", "1950年代", "両切"] })).toEqual([
      "cig-fuji", "cig-pearl", "cig-ikoi", "cig-midori-jp",
    ]);
    expect(find("", { tags: ["台湾", "1930年代"] })).toEqual(["cig-tw-shichisei", "cig-tw-akebono"]);
    expect(find("", { tags: ["オーストラリア", "40本入り"] })).toEqual(["cig-brandon-slims"]);
  });

  it("searches historical names without counting variants as separate brands", () => {
    for (const [query, id] of [
      ["御大典 グローリー", "cig-glory"], ["真珠貝 ぱーる", "cig-pearl"],
      ["薄荷 みどり", "cig-midori-jp"], ["信号旗 帆船", "cig-marina"],
      ["臺灣 紅茉莉牌", "cig-tw-red-jasmine"], ["シチセイ 七星山", "cig-tw-shichisei"],
      ["海外 ＡＫＥＢＯＮＯ", "cig-tw-akebono"], ["British Consol Export", "cig-export-ca"],
      ["米国 Parliament", "cig-parliament"], ["ＬＡＲＫ １００ｍｍ", "cig-lark"],
      ["ウインフィールド 25本入り", "cig-winfield"], ["Brandon Slims", "cig-brandon-slims"],
    ] as const) {
      expect(find(query), query).toEqual([id]);
    }
  });

  it("uses the first variant for a brand and the specific issue for a product", () => {
    for (const [id, year] of [
      ["cig-fuji", 1953], ["cig-ikoi", 1956], ["cig-midori-jp", 1957],
      ["cig-olympias", 1963], ["cig-marina", 1972], ["cig-tw-red-jasmine", 1922],
      ["cig-export-ca", 1928], ["cig-parliament", 1931], ["cig-lark", 1963],
      ["cig-winfield", 1972], ["cig-brandon-slims", 1988],
    ] as const) {
      expect(cigarettes.find((item) => item.id === id)?.introducedYear, id).toBe(year);
    }
  });

  it("limits year searches by documented sales end, not the end of production", () => {
    for (const [id, end] of [["cig-tw-shichisei", 1936], ["cig-corona-jp", 1949], ["cig-ikoi", 1974]] as const) {
      expect(find("", { year: String(end), status: "discontinued" })).toContain(id);
      expect(find("", { year: String(end + 1), includeUnknown: true })).not.toContain(id);
    }
    for (const id of ["cig-fuji", "cig-pearl", "cig-midori-jp", "cig-olympias", "cig-marina"]) {
      expect(cigarettes.find((item) => item.id === id)).toMatchObject({
        status: "discontinued", discontinuedYear: null,
      });
    }
  });

  it("checks introduction boundaries and leaves conflicting dates unconfirmed", () => {
    for (const item of cigarettes.filter((i) => addedIds.has(i.id) || i.id === "cig-murai-hero")) {
      if (item.introducedYear === null) {
        expect(item.id).toBe("cig-tengu");
        expect(find("", { year: "1892" })).not.toContain(item.id);
        expect(find("", { year: "1892", includeUnknown: true })).toContain(item.id);
      } else {
        expect(find("", { year: String(item.introducedYear - 1) })).not.toContain(item.id);
        expect(find("", { year: String(item.introducedYear) })).toContain(item.id);
      }
    }
  });

  it("separates harvest, design, variant and first sale dates", () => {
    for (const [id, year] of [
      ["cig-murai-hero", 1894], ["cig-memphis", 1897], ["cig-ernte-23", 1925],
      ["cig-gitanes", 1910], ["cig-tw-long-life", 1958], ["cig-the-peace", 2012],
      ["cig-sunny-gold-8", 2023],
    ] as const) {
      expect(cigarettes.find((item) => item.id === id)?.introducedYear).toBe(year);
    }
  });

  it("distinguishes the two Cherries and keeps production end separate from sale end", () => {
    expect(find("チェリー", { tags: ["明治", "両切"] })).toContain("cherry-1904");
    expect(find("チェリー", { tags: ["フィルター付き"], year: "2011" })).toEqual(["cig-cherry-1970"]);
    expect(find("チェリー", { tags: ["フィルター付き"], year: "2012" })).toEqual([]);
    for (const id of ["cig-fact", "cig-lucia", "cig-shinsei"]) {
      expect(cigarettes.find((item) => item.id === id)).toMatchObject({
        status: "discontinued", discontinuedYear: null,
      });
    }
  });

  it("keeps related items and illustrated history linked to the correct records", () => {
    for (const item of cigarettes.filter((i) => addedIds.has(i.id))) {
      expect(item.facts.history.sourceIds.length).toBeGreaterThan(0);
      expect(item.facts.appearance.sourceIds.length).toBeGreaterThan(0);
      expect(new Set(item.relatedIds).size).toBe(3);
      const related = similarItems(item, smokingCatalog.items);
      expect(related.every((other) => other.category === "cigarette"), item.id).toBe(true);
      expect(related.some((other) => item.relatedIds.includes(other.id)), item.id).toBe(true);
    }
  });
});
