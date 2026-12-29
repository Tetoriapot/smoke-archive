import { describe, expect, it } from "vitest";
import { armsCatalog } from ".";
import { existsInYear, filterItems, initialFilters, similarItems } from "../lib/catalog";

const { items } = armsCatalog;
const search = (query: string, tags: string[] = []) =>
  filterItems(items, { ...initialFilters, query, tags }).map((item) => item.id);

describe("illustrated firearms and personal protection", () => {
  it("keeps both groups distinct and includes the original records", () => {
    const guns = items.filter((item) =>
      ["handgun", "rifle", "antique"].includes(item.category),
    );
    expect(guns).toHaveLength(24);
    expect(items).toHaveLength(48);
    expect(search("", ["護身具"])).toEqual(
      items.filter((item) => !guns.includes(item)).map((item) => item.id),
    );
    expect(items.map((item) => item.id)).toEqual(expect.arrayContaining([
      "colt-saa", "garand-m1", "japanese-matchlock", "jitte", "tessen",
      "wrexham-buckler", "kusari-katabira", "metropolitan-whistle",
    ]));
  });

  it("matches model numbers, readings and combinations of tags", () => {
    expect(search("まうざー Ｃ９６")).toEqual(["mauser-c96"]);
    expect(search("ＡＫ４７")).toEqual(["ak-47"]);
    expect(search("GS-120-V")).toEqual(["sonic-gs120"]);
    expect(search("そでがらみ")).toEqual(["sodegarami"]);
    expect(search("", ["三道具", "江戸"])).toEqual(["sasumata", "sodegarami", "tsukubo"]);
    expect(search("", ["盾", "詩文"])).toEqual(["persian-sipar"]);
  });

  it("uses introduction or adoption years instead of design and specimen dates", () => {
    for (const [id, year] of [
      ["walther-ppk", 1931], ["ak-47", 1949], ["arisaka-type-38", 1906],
      ["lee-enfield-smle", 1915], ["baker-rifle", 1800],
    ] as const) {
      const item = items.find((entry) => entry.id === id)!;
      expect(existsInYear(item, year - 1)).toBe(false);
      expect(existsInYear(item, year)).toBe(true);
      expect(item.facts.history.sourceIds).toEqual(expect.arrayContaining(item.dateSourceIds));
    }
    const shield = items.find((entry) => entry.id === "persian-sipar")!;
    expect(shield.introducedYear).toBeNull();
    expect(existsInYear(shield, 1900)).toBe(false);
    expect(existsInYear(shield, 1900, true)).toBe(true);
  });

  it("distinguishes a production pause from discontinued products", () => {
    const stopped = filterItems(items, { ...initialFilters, status: "discontinued" });
    expect(stopped.map((item) => item.id)).toContain("asmix-ge073p");
    expect(stopped.map((item) => item.id)).not.toContain("walther-ppk");
    expect(items.find((item) => item.id === "asmix-ge073p")?.discontinuedYear).toBeNull();
  });

  it("links every record to related material and separate creative suggestions", () => {
    for (const item of items) {
      const related = similarItems(item, items);
      expect(related.some((other) => item.relatedIds.includes(other.id)), item.id).toBe(true);
      expect(item.creative.props.length).toBeGreaterThan(0);
      expect(item.creative.summary.trim()).not.toBe("");
      expect(item.creative.counterpoint.trim()).not.toBe("");
    }
  });
});
