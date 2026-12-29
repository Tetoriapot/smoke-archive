export type Category =
  | "cigarette"
  | "cigar"
  | "pipe"
  | "shisha"
  | "vape"
  | "heated"
  | "kiseru"
  | "ryo"
  | "snuff"
  | "chew"
  | "lighter"
  | "match"
  | "ashtray"
  | "handgun"
  | "rifle"
  | "antique"
  | "japanese"
  | "shield"
  | "armor"
  | "alarm"
  | "knife";
export type CommonFactKey =
  | "manufacturer"
  | "origin"
  | "history"
  | "appearance"
  | "culture";
type SmokingFactKey = "aroma" | "advertising" | "japanImage";
export type FactKey = CommonFactKey | SmokingFactKey;
export type Fact = {
  text: string;
  confidence: "confirmed" | "attributed" | "unverified";
  sourceIds: string[];
};
export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  checkedAt: string;
  scope: string;
};
export type Criterion =
  | "age"
  | "occupation"
  | "personality"
  | "era"
  | "country"
  | "clothing"
  | "budget"
  | "aesthetic";
export type Item = {
  id: string;
  name: string;
  originalName: string;
  category: Category;
  subcategory: string;
  kind: "brand" | "product" | "type";
  brand: string;
  introducedYear: number | null;
  discontinuedYear: number | null;
  status: "current" | "discontinued" | "unknown";
  dateSourceIds: string[];
  statusSourceIds: string[];
  facts: Record<CommonFactKey, Fact> & Partial<Record<SmokingFactKey, Fact>>;
  creative: {
    summary: string;
    rationale: string;
    counterpoint: string;
    matches: Partial<Record<Criterion, string[]>>;
    gaps: Partial<Record<Criterion, string[]>>;
    gestures: string[];
    props: string[];
  };
  tags: string[];
  palette: string[];
  relatedIds: string[];
  sources: Source[];
};
export type Gesture = {
  id: string;
  title: string;
  category: Category | "common";
  tags: string[];
  description: string;
  confidence: "confirmed" | "unverified";
  staging: string;
  sourceIds: string[];
};
