import { describe, expect, it } from "vitest";
import { smokingCatalog } from ".";
import shapes from "./pipe-shapes.json";
import { filterItems, initialFilters, similarItems } from "../lib/catalog";

function pipes(query = "", tags: string[] = [], year = "", includeUnknown = false) {
  return filterItems(smokingCatalog.items, {
    ...initialFilters,
    category: "pipe",
    query,
    tags,
    year,
    includeUnknown,
  }).map((item) => item.id);
}

describe("pipe shapes", () => {
  it("keeps existing pipes and tobacco alongside the new equipment types", () => {
    const ids = pipes();
    expect(ids).toEqual(expect.arrayContaining([
      "peterson-system",
      "savinelli-churchwarden-921",
      "macarthur-five-star",
      "meerschaum-pipe",
      "borkum-riff",
    ]));
    expect(shapes.length).toBeGreaterThanOrEqual(16);
    for (const shape of shapes) {
      expect(ids).toContain(shape.id);
      expect(shape.kind).toBe("type");
      expect(shape.facts.appearance.sourceIds.length).toBeGreaterThan(0);
    }
  });

  it("matches kana, full-width letters, alternate names and materials", () => {
    expect(pipes("ちぇりーうっど")).toContain("pipe-cherrywood");
    expect(pipes("ＯＯＭ ＰＡＵＬ")).toContain("pipe-oom-paul");
    expect(pipes("ハンガリアン")).toContain("pipe-oom-paul");
    expect(pipes("ひょうたん 海泡石")).toContain("pipe-calabash");
    expect(pipes("算盤型")).toContain("pipe-bulldog");
  });

  it("distinguishes similar silhouettes by shank, bend and base", () => {
    for (const [tag, first, second, detail] of [
      ["長い軸", "pipe-canadian", "pipe-lovat", "楕円軸"],
      ["平底", "pipe-cherrywood", "pipe-poker", "曲管"],
      ["溝付き", "pipe-bulldog", "pipe-rhodesian", "ひし形の軸"],
    ]) {
      expect(pipes("", [tag])).toEqual(expect.arrayContaining([first, second]));
      const filtered = pipes("", [tag, detail]);
      expect(filtered).toContain(first);
      expect(filtered).not.toContain(second);
    }
  });

  it("does not treat catalog years or estimated decades as introduction years", () => {
    for (const id of ["pipe-bulldog", "pipe-dublin", "pipe-billiard"]) {
      expect(pipes("", [], "2000")).not.toContain(id);
      expect(pipes("", [], "2000", true)).toContain(id);
    }
  });

  it("shows the paired shapes in related materials", () => {
    for (const [a, b] of [
      ["pipe-canadian", "pipe-lovat"],
      ["pipe-bulldog", "pipe-rhodesian"],
      ["pipe-poker", "pipe-cherrywood"],
    ]) {
      const { items } = smokingCatalog;
      for (const [id, related] of [[a, b], [b, a]]) {
        const item = items.find((entry) => entry.id === id)!;
        expect(similarItems(item, items).map((entry) => entry.id)).toContain(related);
      }
    }
  });
});
