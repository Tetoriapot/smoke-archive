import type { Category, CommonFactKey, Criterion, FactKey } from "./types";
type CategoryInfo = {
  id: Category;
  label: string;
  short: string;
  en: string;
  number: string;
};
export const smokingCategories: CategoryInfo[] = [
  {
    id: "cigarette",
    label: "紙巻きタバコ",
    short: "紙巻き",
    en: "CIGARETTES",
    number: "01",
  },
  {
    id: "cigar",
    label: "葉巻・シガリロ",
    short: "葉巻",
    en: "CIGARS & CIGARILLOS",
    number: "02",
  },
  {
    id: "pipe",
    label: "パイプ・パイプ用葉",
    short: "パイプ",
    en: "PIPES & TOBACCO",
    number: "03",
  },
  {
    id: "shisha",
    label: "シーシャ・フレーバー",
    short: "シーシャ",
    en: "SHISHA",
    number: "04",
  },
  {
    id: "vape",
    label: "VAPE・電子タバコ",
    short: "VAPE",
    en: "VAPORIZERS",
    number: "05",
  },
  {
    id: "heated",
    label: "加熱式タバコ",
    short: "加熱式",
    en: "HEATED TOBACCO",
    number: "06",
  },
  {
    id: "kiseru",
    label: "煙管・刻みタバコ",
    short: "煙管",
    en: "KISERU",
    number: "07",
  },
  {
    id: "ryo",
    label: "手巻きタバコ",
    short: "手巻き",
    en: "ROLL YOUR OWN",
    number: "08",
  },
  {
    id: "snuff",
    label: "嗅ぎタバコ",
    short: "嗅ぎ",
    en: "SNUFF & SNUS",
    number: "09",
  },
  {
    id: "chew",
    label: "噛みタバコ",
    short: "噛み",
    en: "CHEWING TOBACCO",
    number: "10",
  },
  {
    id: "lighter",
    label: "ライター",
    short: "ライター",
    en: "LIGHTERS",
    number: "11",
  },
  {
    id: "match",
    label: "マッチ",
    short: "マッチ",
    en: "MATCHES",
    number: "12",
  },
  {
    id: "ashtray",
    label: "灰皿",
    short: "灰皿",
    en: "ASHTRAYS",
    number: "13",
  },
];
export const armsCategories: CategoryInfo[] = [
  { id: "handgun", label: "拳銃", short: "拳銃", en: "HANDGUNS", number: "01" },
  { id: "rifle", label: "小銃・ライフル", short: "小銃", en: "RIFLES", number: "02" },
  { id: "antique", label: "古式銃", short: "古式銃", en: "ANTIQUE GUNS", number: "03" },
  { id: "japanese", label: "日本の護身具・捕具", short: "護身具・捕具", en: "JAPANESE DEFENSE & POLICING", number: "04" },
  { id: "shield", label: "盾", short: "盾", en: "SHIELDS", number: "05" },
  { id: "armor", label: "着用する防具", short: "防具", en: "BODY ARMOR", number: "06" },
  { id: "alarm", label: "警笛・防犯ブザー", short: "警笛・ブザー", en: "ALARMS", number: "07" },
  { id: "knife", label: "ナイフ", short: "ナイフ", en: "KNIVES", number: "08" },
];
export const categories = [...smokingCategories, ...armsCategories];
export const factLabels: Record<FactKey, string> = {
  manufacturer: "製造元・ブランド運営元",
  origin: "発祥国・地域",
  history: "登場年代・歴史",
  appearance: "外観・形状・パッケージ",
  aroma: "味・香り",
  culture: "文化・映画・文学",
  advertising: "広告・歴史上のイメージ",
  japanImage: "日本での通俗的イメージ",
};
export const armsFactLabels: Record<CommonFactKey, string> = {
  manufacturer: "製作者・製造元",
  origin: "国・地域",
  history: "登場年代・歴史",
  appearance: "外観・形状・素材",
  culture: "文化・時代背景",
};
const mixedFactLabels: Record<FactKey, string> = {
  ...factLabels,
  manufacturer: "製作者・製造元・ブランド運営元",
  origin: "国・地域",
  appearance: "外観・形状・素材・パッケージ",
  culture: "文化・時代背景・映画・文学",
};
export function factFieldsFor(category?: Category | "mixed") {
  const labels = category === "mixed"
    ? mixedFactLabels
    : armsCategories.some((c) => c.id === category)
      ? armsFactLabels
      : factLabels;
  return Object.entries(labels) as [FactKey, string][];
}
export const criteria: { id: Criterion; label: string; options: string[] }[] = [
  { id: "age", label: "年齢層", options: ["20代", "30代", "40代以上"] },
  {
    id: "occupation",
    label: "職業",
    options: [
      "探偵",
      "作家",
      "研究者",
      "職人",
      "会社員",
      "経営者",
      "芸術家",
      "旅人",
    ],
  },
  {
    id: "personality",
    label: "性格",
    options: ["寡黙", "社交的", "几帳面", "大胆", "内向的"],
  },
  {
    id: "era",
    label: "時代",
    options: ["現代", "昭和", "大正・明治", "19世紀", "江戸"],
  },
  {
    id: "country",
    label: "舞台の国・地域",
    options: ["日本", "英国", "米国", "キューバ", "中東", "その他"],
  },
  {
    id: "clothing",
    label: "服装",
    options: ["スーツ", "和装", "作業着", "カジュアル"],
  },
  { id: "budget", label: "経済状況", options: ["質素", "中庸", "裕福"] },
  {
    id: "aesthetic",
    label: "美意識",
    options: ["実用", "伝統", "洗練", "前衛"],
  },
];
export const statusLabels = {
  current: "現行",
  discontinued: "終売",
  unknown: "現行状況 未確認",
};
export const kindLabels = {
  brand: "ブランド",
  product: "個別製品",
  type: "器具の型式",
};
export const confidenceLabels = {
  confirmed: "出典で確認",
  attributed: "出典側の説明",
  unverified: "未確認",
};
export const storageKeys = {
  theme: "smoke-archive:theme:v1",
};
