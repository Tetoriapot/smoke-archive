import { describe, expect, it } from "vitest";
import { items } from ".";
import additions from "./cigars.json";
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
    ] as const) {
      expect(cigars("", [], String(year - 1))).not.toContain(id);
      expect(cigars("", [], String(year))).toContain(id);
    }
  });

  it("keeps registration dates and approximate decades out of the year filter", () => {
    for (const id of ["sancho-panza-cuba", "diplomaticos-cuba"]) {
      expect(cigars("", [], "2000")).not.toContain(id);
      expect(cigars("", [], "2000", true)).toContain(id);
    }
  });
});
