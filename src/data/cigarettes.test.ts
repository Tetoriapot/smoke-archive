import { describe, expect, it } from "vitest";
import { items } from ".";
import cigarettes from "./cigarettes.json";
import { filterItems, initialFilters } from "../lib/catalog";

function search(query: string, year = "", tags: string[] = []) {
  return filterItems(items, {
    ...initialFilters,
    category: "cigarette",
    query,
    year,
    tags,
  }).map((item) => item.id);
}

describe("cigarette archive", () => {
  it("indexes both the original and added entries under cigarettes", () => {
    const ids = search("");
    expect(ids).toContain("seven-stars");
    expect(ids).toHaveLength(new Set(ids).size);
    expect(ids.length).toBeGreaterThanOrEqual(39);
    for (const entry of cigarettes) expect(ids).toContain(entry.id);
  });

  it("finds the Meiji mouthpiece and non-filtered groups separately", () => {
    const mouthpiece = search("", "1904", ["口付", "明治"]);
    const plain = search("", "1904", ["両切", "明治"]);
    expect(mouthpiece).toEqual(expect.arrayContaining([
      "shikishima-1904", "yamato-1904", "asahi-1904",
      "yamazakura-1904", "camellia-1904",
    ]));
    expect(plain).toEqual(expect.arrayContaining([
      "star-1904", "cherry-1904", "lily-1904",
    ]));
    expect(plain.some((id) => mouthpiece.includes(id))).toBe(false);
    expect(search("しきしま", "1903")).not.toContain("shikishima-1904");
  });

  it("uses the first appearance, not the transfer or relaunch year", () => {
    for (const [query, id, year] of [
      ["うるま", "uruma", 1960],
      ["わかば", "wakaba", 1966],
      ["エコー", "echo", 1968],
      ["ＮＡＴＵＲＡＬ AMERICAN", "natural-american-spirit", 1982],
      ["アリア", "pianissimo-aria", 1995],
    ] as const) {
      expect(search(query, String(year - 1))).not.toContain(id);
      expect(search(query, String(year))).toContain(id);
    }
  });

  it("links historical names to the same record without inventing an end year", () => {
    expect(search("金鵄")).toContain("golden-bat");
    expect(items.find((item) => item.id === "golden-bat")).toMatchObject({
      introducedYear: 1906,
      status: "discontinued",
      discontinuedYear: null,
    });
  });
});
