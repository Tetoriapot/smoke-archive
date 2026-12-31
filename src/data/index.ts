import tobacco from "./tobacco.json";
import extraTobacco from "./tobacco-extra.json";
import pipes from "./pipes.json";
import devices from "./devices.json";
import cigarettes from "./cigarettes.json";
import cigars from "./cigars.json";
import cigarProducts from "./cigar-products.json";
import pipeShapes from "./pipe-shapes.json";
import shisha from "./shisha.json";
import vape from "./vape.json";
import heated from "./heated.json";
import kiseru from "./kiseru.json";
import rollingTobacco from "./rolling-tobacco.json";
import smokeless from "./smokeless.json";
import ignition from "./lighters-matches.json";
import cigarettePacks from "./cigarette-packs.json";
import ashtrays from "./ashtrays.json";
import cigaretteHistory from "./cigarette-history.json";
import arms from "./arms.json";
import historicalFirearms from "./historical-firearms.json";
import historicalFirearms2 from "./historical-firearms-2.json";
import gestureData from "./gestures.json";
import gestureSourceData from "./gesture-sources.json";
import type { Item, Gesture, Source } from "../types";
import { armsCategories, smokingCategories } from "../constants";
// JSON is validated by the data integrity tests before production builds.
const smokingItems = [
  ...tobacco,
  ...extraTobacco,
  ...pipes,
  ...devices,
  ...cigarettes,
  ...cigars,
  ...cigarProducts,
  ...pipeShapes,
  ...shisha,
  ...vape,
  ...heated,
  ...kiseru,
  ...rollingTobacco,
  ...smokeless,
  ...ignition,
  ...cigarettePacks,
  ...ashtrays,
  ...cigaretteHistory,
] as Item[];
export const smokingCatalog = {
  path: "/catalog",
  label: "銘柄・喫煙具図鑑",
  description: "ブランド、個別製品、器具の型式を区別して収録しています。",
  placeholder: "銘柄・英語名・キーワードで検索",
  filename: "SMOKE-ARCHIVE_資料",
  items: smokingItems,
  categories: smokingCategories,
};
export const armsCatalog = {
  path: "/arms",
  label: "銃・護身具図鑑",
  description: "銃・護身具・ナイフの外観、素材、歴史を調べられます。人物設定や小道具の案も掲載しています。",
  placeholder: "名称・型番・作品名・キーワードで検索",
  filename: "SMOKE-ARCHIVE_銃・護身具",
  items: [...arms, ...historicalFirearms, ...historicalFirearms2] as Item[],
  categories: armsCategories,
};
export const catalogs = [smokingCatalog, armsCatalog];
export type CatalogData = (typeof catalogs)[number];
export const items = catalogs.flatMap((catalog) => catalog.items);
export function catalogFor(item: Item) {
  return catalogs.find((catalog) =>
    catalog.categories.some((category) => category.id === item.category),
  )!;
}
export const gestures = gestureData as Gesture[];
export const healthSource: Source = {
  id: "who-tobacco",
  title: "Tobacco and nicotine",
  publisher: "World Health Organization",
  url: "https://www.who.int/news-room/fact-sheets/detail/tobacco",
  checkedAt: "2026-12-30",
  scope:
    "嗅ぎタバコ・噛みタバコなどの無煙たばこを含む、すべてのたばこ製品の健康リスクと電子タバコの有害性。",
};
export const sources: Source[] = Array.from(
  new Map(
    [
      ...items.flatMap((i) => i.sources),
      ...(gestureSourceData as Source[]),
      healthSource,
    ].map((s) => [s.id, s]),
  ).values(),
);
