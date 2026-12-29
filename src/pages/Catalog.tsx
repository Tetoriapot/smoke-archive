import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Download,
  Info,
  Search,
  Shuffle,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { categories as allCategories } from "../constants";
import { armsCatalog, catalogs, items as allItems, smokingCatalog } from "../data";
import type { CatalogData } from "../data";
import type { Item } from "../types";
import { filterItems, initialFilters, randomItem, shouldSearchAll } from "../lib/catalog";
import { catalogCSV, download } from "../lib/export";
import { ItemCard, Empty, PageHeading } from "../components/Common";
import { HeroArtwork, Silhouette } from "../components/Artwork";

const searchScopes = [
  { value: "all", label: "すべて", catalog: null },
  { value: "smoking", label: "銘柄・喫煙具", catalog: smokingCatalog },
  { value: "arms", label: "銃・護身具", catalog: armsCatalog },
];
type SearchScope = (typeof searchScopes)[number];

export function Catalog({
  home = false,
  catalog = smokingCatalog,
}: {
  home?: boolean;
  catalog?: CatalogData;
}) {
  const [{ scope, switchedFrom }, setSelection] = useState<{
    scope: SearchScope;
    switchedFrom?: SearchScope;
  }>({ scope: searchScopes[0] });
  const matchingRadio = useRef<HTMLInputElement>(null);
  const target = home ? scope.catalog : catalog;
  const items = target?.items ?? allItems;
  const { categories, filename } = target ?? catalog;
  const searchHint = target?.placeholder ?? "銘柄・喫煙具と銃・護身具を検索";
  const CollectionTitle = home ? "h1" : "h2";
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState("archive");
  const [expanded, setExpanded] = useState(false);
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const tag of new Set(item.tags)) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts].sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
  }, [items]);
  const results = useMemo(() => {
    const byScope = new Map<CatalogData | null, Item[]>();
    for (const entry of home ? catalogs : [catalog]) {
      byScope.set(entry, filterItems(entry.items, filters));
    }
    if (home) byScope.set(null, [...byScope.values()].flat());
    return byScope;
  }, [catalog, filters, home]);
  const scopeCount = (option: SearchScope) => results.get(option.catalog)?.length ?? 0;
  // Keep the archive order intact when sorting or switching scopes.
  const filtered = results.get(target)?.slice() ?? [];
  const totalCount = results.get(null)?.length ?? 0;
  if (home && scope.catalog && shouldSearchAll(filtered.length, totalCount)) {
    setSelection({ scope: searchScopes[0], switchedFrom: scope });
  } else if (switchedFrom && (!totalCount || scopeCount(switchedFrom))) {
    // Keep the notice while typing, but never show it again for an unrelated search.
    setSelection({ scope });
  }
  const matchingScope = switchedFrom && searchScopes.find(
    (option) => option.catalog && scopeCount(option) > 0,
  );
  if (sort === "name")
    filtered.sort((a, b) => a.name.localeCompare(b.name, "ja"));
  if (sort === "year")
    filtered.sort(
      (a, b) => (a.introducedYear ?? Infinity) - (b.introducedYear ?? Infinity),
    );
  const active =
    scope.catalog ||
    filters.query ||
    filters.category !== "all" ||
    filters.tags.length ||
    filters.year ||
    filters.status !== "all";
  function resetFilters() {
    setSelection({ scope: searchScopes[0] });
    setFilters(initialFilters);
  }
  function random() {
    const item = randomItem(filtered);
    if (item) window.location.hash = `/item/${item.id}`;
  }
  return (
    <>
      {home ? (
        <section className="hero" hidden>
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="tiny-line" /> A REFERENCE FOR STORYTELLERS
            </p>
            <h1>
              創作用
              <br />
              キャラクター図鑑<span className="gold-dot">.</span>
            </h1>
            <p>
              成人キャラクターの設定と時代考証に使える資料集。
            </p>
            <div className="catalog-links">
              {catalogs.map((entry) => (
                <a key={entry.path} href={`#${entry.path}`}>
                  {entry.label} <ArrowRight size={14} />
                </a>
              ))}
            </div>
            <div className="hero-stats">
              <span>
                <b>{allItems.length}</b> 収録資料
              </span>
              <i />
              <span>
                <b>{allCategories.length}</b> カテゴリー
              </span>
              <i />
              <span>出典・確認日を掲載</span>
            </div>
          </div>
          <HeroArtwork />
        </section>
      ) : (
        <PageHeading
          eyebrow="THE COLLECTION"
          title={catalog.label}
          description={catalog.description}
        />
      )}
      <section className="category-section" aria-label="カテゴリー" hidden={home}>
        <div className="section-label">
          <span>{home ? catalog.label : "BROWSE BY CATEGORY"}</span>
          <button onClick={() => setFilters({ ...filters, category: "all" })}>
            すべてのカテゴリー <ArrowRight size={13} />
          </button>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() =>
                setFilters({
                  ...filters,
                  category:
                    filters.category === category.id ? "all" : category.id,
                })
              }
              className={`category-tile ${filters.category === category.id ? "active" : ""}`}
              aria-pressed={filters.category === category.id}
            >
              <Silhouette category={category.id} />
              <span>{category.short}</span>
              <small>
                {String(
                  items.filter((i) => i.category === category.id).length,
                ).padStart(2, "0")}
              </small>
            </button>
          ))}
        </div>
      </section>
      <section
        className="collection-section"
        aria-labelledby="collection-title"
      >
        <div className="section-title">
          <div>
            <span className="eyebrow">EXPLORE THE ARCHIVE</span>
            <CollectionTitle id="collection-title">
              資料を探す{" "}
              <span>
                {filtered.length} <small>件</small>
              </span>
            </CollectionTitle>
          </div>
          <button
            className="text-button"
            disabled={!filtered.length}
            onClick={random}
          >
            <Shuffle size={16} />
            ランダムに表示
          </button>
        </div>
        {home && (
          <div className="search-scope" role="radiogroup" aria-labelledby="scope-label">
            <span id="scope-label">検索対象</span>
            <div className="scope-options">
              {searchScopes.map((option) => {
                const count = scopeCount(option);
                return (
                  <label key={option.value}>
                    <input
                      ref={option === matchingScope ? matchingRadio : undefined}
                      type="radio"
                      name="search-scope"
                      value={option.value}
                      aria-label={option.label}
                      aria-describedby={`scope-count-${option.value}`}
                      checked={scope === option}
                      disabled={count === 0}
                      onChange={() => setSelection({ scope: option })}
                    />
                    <span>
                      {option.label}
                      <small id={`scope-count-${option.value}`}>{count}件</small>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
        <div className="search-bar">
          <Search size={20} />
          <label className="sr-only" htmlFor="archive-search">
            {home ? searchHint : "資料を検索"}
          </label>
          <input
            id="archive-search"
            aria-describedby={matchingScope ? "scope-notice" : undefined}
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder={searchHint}
          />
          {filters.query && (
            <button
              className="icon-button"
              aria-label="検索をクリア"
              onClick={() => setFilters({ ...filters, query: "" })}
            >
              <X size={17} />
            </button>
          )}
          <button
            className={`filter-button ${expanded ? "active" : ""}`}
            aria-label="絞り込み"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls="advanced-filters"
          >
            <SlidersHorizontal size={16} />
            <span>絞り込み</span>
          </button>
        </div>
        {home && (
          <div className="scope-notice">
            <p id="scope-notice" role="status" aria-atomic="true">
              {switchedFrom && matchingScope && (
                <>
                  <Info size={15} aria-hidden="true" />
                  <span>「{switchedFrom.label}」が0件で、「{matchingScope.label}」に{scopeCount(matchingScope)}件あるため、検索対象を「すべて」に切り替えました。</span>
                </>
              )}
            </p>
            {switchedFrom && matchingScope && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setSelection({ scope: matchingScope });
                  matchingRadio.current?.focus();
                }}
              >
                {matchingScope.label}だけに絞り込む
              </button>
            )}
          </div>
        )}
        {expanded && (
          <div className="advanced-filters" id="advanced-filters">
            <label>
              時代考証の基準年
              <input
                type="number"
                min="1500"
                max="2200"
                placeholder="例：1950"
                value={filters.year}
                onChange={(e) =>
                  setFilters({ ...filters, year: e.target.value })
                }
              />
            </label>
            <label>
              現行・終売
              <select
                value={filters.status}
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value })
                }
              >
                <option value="all">すべて</option>
                <option value="current">現行</option>
                <option value="discontinued">終売</option>
                <option value="unknown">未確認</option>
              </select>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={filters.includeUnknown}
                onChange={(e) =>
                  setFilters({ ...filters, includeUnknown: e.target.checked })
                }
              />
              登場年が未確認の資料も含める
            </label>
            <p className="muted small full-width">
              登場年・終売年で絞り込みます。
              {(!target || target === armsCatalog) &&
                "銃の登場年に軍の採用年を使った資料もあります。"}
              {!target
                ? "収蔵品の製作年や当時の流通、パッケージ、地域ごとの法規制は別途確認してください。"
                : target === armsCatalog
                  ? "収蔵品の製作年や当時の地域ごとの法規制は別途確認してください。"
                  : "当時の地域別流通、パッケージ、法規制は別途確認してください。"}
              終売年が未確認の資料は除外しません。
            </p>
            <label className="full-width">
              すべてのタグ
              <select
                value=""
                onChange={(e) =>
                  e.target.value &&
                  setFilters({
                    ...filters,
                    tags: [...new Set([...filters.tags, e.target.value])],
                  })
                }
              >
                <option value="">追加するタグを選択</option>
                {tags.map((tag) => (
                  <option key={tag}>{tag}</option>
                ))}
              </select>
            </label>
          </div>
        )}
        <div className="popular-tags">
          <span>創作タグ</span>
          {[...new Set([...filters.tags, ...tags.slice(0, 7)])].map((tag) => (
            <button
              key={tag}
              className={`tag ${filters.tags.includes(tag) ? "active" : ""}`}
              aria-pressed={filters.tags.includes(tag)}
              onClick={() =>
                setFilters({
                  ...filters,
                  tags: filters.tags.includes(tag)
                    ? filters.tags.filter((t) => t !== tag)
                    : [...filters.tags, tag],
                })
              }
            >
              {tag}
              {filters.tags.includes(tag) && <X size={12} />}
            </button>
          ))}
        </div>
        <div className="result-toolbar">
          <p aria-live="polite">
            {filters.category !== "all"
              ? categories.find((c) => c.id === filters.category)?.label
              : scope.catalog ? scope.label : "すべての資料"}
            <span className="muted"> / {filtered.length}件</span>
          </p>
          <div>
            {!!active && (
              <button
                className="text-button"
                onClick={resetFilters}
              >
                条件をリセット
              </button>
            )}
            <label className="sort-label">
              <span className="sr-only">並び順</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="archive">収録順</option>
                <option value="name">名前順</option>
                <option value="year">登場年順</option>
              </select>
            </label>
          </div>
        </div>
        {filtered.length ? (
          <div className="card-grid">
            {filtered.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                index={(home ? allItems : items).indexOf(item)}
              />
            ))}
          </div>
        ) : (
          <Empty title="条件に一致する資料がありません">
            <p>{home ? "検索条件を変更してください。" : "カテゴリーや検索条件を変更してください。"}</p>
            <button
              className="secondary-button"
              onClick={resetFilters}
            >
              検索条件をリセット
            </button>
          </Empty>
        )}
        <div className="export-row">
          <span className="muted small">
            表示中の{filtered.length}件を書き出す
          </span>
          <button
            className="text-button"
            disabled={!filtered.length}
            onClick={() =>
              download(
                JSON.stringify({ version: 1, items: filtered }, null, 2),
                `${filename}.json`,
                "application/json;charset=utf-8",
              )
            }
          >
            <Download size={14} />
            JSON
          </button>
          <button
            className="text-button"
            disabled={!filtered.length}
            onClick={() =>
              download(
                catalogCSV(filtered),
                `${filename}.csv`,
                "text/csv;charset=utf-8",
              )
            }
          >
            <Download size={14} />
            CSV
          </button>
        </div>
      </section>
    </>
  );
}
