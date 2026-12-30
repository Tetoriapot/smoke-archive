import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { armsCatalog, items, smokingCatalog } from "./data";
import help from "./data/help.json";
import { storageKeys } from "./constants";
import * as catalog from "./lib/catalog";

function renderRoute(hash: string, getItem = vi.fn(() => null)) {
  vi.stubGlobal("window", { location: { hash } });
  vi.stubGlobal("localStorage", { getItem });
  return renderToStaticMarkup(<App />);
}

afterEach(() => vi.unstubAllGlobals());

describe("archive navigation", () => {
  it("lists both catalogs together in the main menu", () => {
    const html = renderRoute("#/");
    const menu = html.match(/<nav\b[^>]*>(.*?)<\/nav>/s)?.[1] ?? "";
    expect(Array.from(menu.matchAll(/href="([^"]+)"/g), (m) => m[1])).toEqual([
      "#/", "#/catalog", "#/arms", "#/sources",
    ]);
  });

  it("starts the home page with search and hides the intro and categories", () => {
    const html = renderRoute("#/");
    expect(html).toMatch(/<section class="hero"[^>]* hidden/);
    expect(html).toMatch(/<section class="category-section"[^>]* hidden/);
    expect(html).toContain('<h1 id="collection-title">資料を探す');
    expect(html).toContain('id="archive-search"');
    expect(html).toContain('placeholder="銘柄・喫煙具と銃・護身具を検索"');
    const ids = Array.from(html.matchAll(/href="#\/item\/([^"]+)" class="card-art"/g), (m) => m[1]);
    expect(ids).toEqual(items.map((item) => item.id));
    expect(html).toContain("表示中の" + items.length + "件を書き出す");
  });

  it("offers three search scopes on the home page with both catalogs selected by default", () => {
    const html = renderRoute("#/");
    const group = html.match(/role="radiogroup" aria-labelledby="scope-label">(.*?)<\/div>/s)?.[1] ?? "";
    expect(group).toContain('id="scope-label">検索対象</span>');
    const options = Array.from(
      group.matchAll(/<input\b([^>]+)\/><span>([^<]+)<small /g),
      ([, attrs, label]) => {
        expect(attrs).toContain('type="radio"');
        expect(attrs).toContain('name="search-scope"');
        expect(attrs).toContain('aria-label="' + label + '"');
        return [label, attrs.includes("checked")];
      },
    );
    expect(options).toEqual([["すべて", true], ["銘柄・喫煙具", false], ["銃・護身具", false]]);
  });

  it("shows the matching count for every scope, including unselected catalogs", () => {
    const html = renderRoute("#/");
    const counts = { all: items.length, smoking: smokingCatalog.items.length, arms: armsCatalog.items.length };
    for (const [scope, total] of Object.entries(counts)) {
      expect(html).toContain('aria-describedby="scope-count-' + scope + '"');
      expect(html).toContain('<small id="scope-count-' + scope + '">' + total + '件</small>');
    }
  });

  it("places an empty live region below the home search bar before any automatic switch", () => {
    const html = renderRoute("#/");
    expect(html).toMatch(/class="search-bar".*?<\/button><\/div><div class="scope-notice"><p id="scope-notice"[^>]*role="status"[^>]*><\/p><\/div>/s);
    expect(html).not.toContain('aria-describedby="scope-notice"');
  });

  it.each([
    ["せぶんすたー", ["arms"]],
    ["るがー Ｐ０８", ["smoking"]],
    ["存在しない資料XYZ", ["all", "smoking", "arms"]],
    ["昭和", []],
  ] as const)("disables only scopes with zero matches for %s", (query, disabled) => {
    const filter = catalog.filterItems;
    const search = vi.spyOn(catalog, "filterItems").mockImplementation(
      (items, filters) => filter(items, { ...filters, query }),
    );
    try {
      const html = renderRoute("#/");
      const radios = html.match(/<input\b[^>]*name="search-scope"[^>]*>/g) ?? [];
      expect(radios).toHaveLength(3);
      const disabledScopes = radios
        .filter((radio) => radio.includes("disabled"))
        .map((radio) => radio.match(/value="([^"]+)"/)?.[1]);
      expect(disabledScopes).toEqual(disabled);
      expect(html).not.toContain("検索対象を「すべて」に切り替えました");
      expect(html).not.toContain("だけに絞り込む</button>");
      for (const scope of disabled) {
        expect(html).toContain('<small id="scope-count-' + scope + '">0件</small>');
      }
    } finally {
      search.mockRestore();
    }
  });

  it("keeps catalog cards and category filters separate", () => {
    for (const catalog of [smokingCatalog, armsCatalog]) {
      const html = renderRoute("#" + catalog.path);
      expect(html).not.toContain('name="search-scope"');
      expect(html).not.toContain('id="scope-notice"');
      expect(html).toContain(`<h1>${catalog.label}</h1>`);
      expect(html).not.toMatch(/<section class="category-section"[^>]* hidden/);
      expect(html.match(/class="category-tile /g)).toHaveLength(catalog.categories.length);
      const ids = Array.from(html.matchAll(/href="#\/item\/([^"]+)" class="card-art"/g), (m) => m[1]);
      expect(ids).toEqual(catalog.items.map((item) => item.id));
    }
  });

  describe.each([smokingCatalog, armsCatalog])("$label detail routes", (catalog) => {
    const ids = new Set(catalog.items.map((i) => i.id));
    it.each(catalog.categories)("keeps the active catalog, facts, sources and related links for $label", ({ id }) => {
      const entries = catalog.items.filter((item) => item.category === id);
      expect(entries.length).toBeGreaterThan(0);
      for (const item of entries) {
        const html = renderRoute(`#/item/${item.id}`);
        expect(html).toContain(`href="#${catalog.path}" class="back-link"`);
        expect(html).toContain(`href="#${catalog.path}" class="active `);
        expect(html.includes("味・香り")).toBe(catalog === smokingCatalog);
        expect(html.includes("外観・形状・素材")).toBe(catalog === armsCatalog);
        expect(html).toContain(`id="source-${item.sources[0].id}"`);
        const links = Array.from(html.matchAll(/href="#\/item\/([^"]+)"/g), (m) => m[1]);
        expect(links.length).toBeGreaterThan(0);
        expect(links.every((id) => ids.has(id) && id !== item.id)).toBe(true);
      }
    });
  });

  it("links sources to records in both catalogs", () => {
    const html = renderRoute("#/sources");
    for (const item of items) expect(html).toContain(`href="#/item/${item.id}"`);
  });

  it("keeps props but omits gestures and the dictionary link from details", () => {
    const html = renderRoute(`#/item/${items[0].id}`);
    expect(html).not.toContain("#/gestures");
    expect(html).toContain("<h3>小道具</h3>");
    expect(html).toContain(items[0].creative.props[0]);
    expect(html).not.toContain(items[0].creative.gestures[0]);
  });

  it("keeps removed controls off the catalog, details and Help", () => {
    const removed = /逆引き|設定帳|お気に入り|比較に追加|比較から外す|所作辞典|しおりボタン|#\/(match|notebook|compare|favorites|gestures)/;
    for (const path of ["#/", "#/catalog", "#/arms", "#/item/jitte", `#/item/${items[0].id}`, "#/sources"]) {
      expect(renderRoute(path)).not.toMatch(removed);
    }
    expect(JSON.stringify(help)).not.toMatch(removed);
  });

  it("only reads the theme from storage", () => {
    const getItem = vi.fn(() => null);
    renderRoute("#/catalog", getItem);
    expect(getItem.mock.calls).toEqual([[storageKeys.theme]]);
  });

  it.each(["match", "notebook", "notebook?item=seven-stars", "compare", "favorites", "gestures"])(
    "offers a return to the archive from the old %s route",
    (path) => {
      const html = renderRoute("#/" + path);
      expect(html).toContain("<h1>ページが見つかりません</h1>");
      expect(html).toContain('href="#/">図鑑トップへ戻る');
    },
  );
});
