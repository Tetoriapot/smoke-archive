import { describe, expect, it } from "vitest";
import { catalogCSV, csvCell } from "./export";
import { items, armsCatalog, smokingCatalog } from "../data";

describe("catalog CSV", () => {
  it("escapes quotes, line breaks and formula injection", () => {
    expect(csvCell('a"b\nc')).toBe('"a""b\nc"');
    expect(csvCell("=1+1")).toBe('"\'=1+1"');
  });
  it("includes UTF-8 BOM, source URLs and certainty", () => {
    const csv = catalogCSV(items.slice(0, 1));
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain(items[0].sources[0].url);
    expect(csv).toContain("unverified");
    expect(csv).toContain("味・香り");
  });
  it("uses the arms columns and preserves each source and confidence", () => {
    const [header, ...rows] = catalogCSV(armsCatalog.items).split("\r\n");
    expect(header).toContain("外観・形状・素材");
    expect(header).not.toMatch(/味・香り|パッケージ/);
    expect(rows).toHaveLength(armsCatalog.items.length);
    armsCatalog.items.forEach((item, i) => {
      expect(rows[i]).toContain(item.id);
      expect(rows[i]).toContain(item.facts.appearance.confidence);
      expect(rows[i]).toContain(item.sources[0].url);
    });
  });
  it("keeps columns and values for both catalogs regardless of sort order", () => {
    const smoking = smokingCatalog.items[0];
    const arm = armsCatalog.items[0];
    const [header, first, second] = catalogCSV([arm, smoking]).split("\r\n");
    expect(header).toContain("外観・形状・素材・パッケージ");
    expect(header).toContain("味・香り");
    expect(first).toContain(csvCell(arm.facts.appearance.text));
    expect(second).toContain(csvCell(smoking.facts.aroma!.text));
    expect(second).toContain(csvCell(smoking.facts.aroma!.confidence));
    expect(catalogCSV([smoking, arm]).split("\r\n")).toEqual([header, second, first]);
  });
});
