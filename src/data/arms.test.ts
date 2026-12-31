import { describe, expect, it } from "vitest";
import { armsCatalog } from ".";
import { existsInYear, filterItems, initialFilters, similarItems } from "../lib/catalog";

const { items } = armsCatalog;
const search = (query: string, tags: string[] = []) =>
  filterItems(items, { ...initialFilters, query, tags }).map((item) => item.id);
const re4Knives = [
  "re4-combat-knife", "re4-fighting-knife", "re4-kitchen-knife",
  "re4-boot-knife", "re4-primal-knife", "re4-tactical-knife", "re4-elite-knife",
];
const reKnives = [
  ...re4Knives, "re7-pocket-knife", "village-karambit", "requiem-hunting-knife",
  "requiem-makeshift-knife", "village-dagger-of-deaths-flowers",
];

describe("illustrated firearms and personal protection", () => {
  it("keeps firearms, protection and knives distinct and includes the original records", () => {
    const guns = items.filter((item) =>
      ["handgun", "rifle", "antique"].includes(item.category),
    );
    expect(guns).toHaveLength(288);
    const protection = items.filter((item) =>
      ["japanese", "shield", "armor", "alarm"].includes(item.category),
    );
    expect(protection).toHaveLength(24);
    expect(items).toHaveLength(344);
    expect(search("", ["護身具"])).toEqual(protection.map((item) => item.id));
    expect(items.map((item) => item.id)).toEqual(expect.arrayContaining([
      "colt-saa", "garand-m1", "japanese-matchlock", "jitte", "tessen",
      "wrexham-buckler", "kusari-katabira", "metropolitan-whistle",
    ]));
  });

  it("groups documented historical firearms without treating them as game models", () => {
    const historical = items.filter((item) => item.tags.includes("歴史的な銃"));
    expect(historical).toHaveLength(248);
    for (const [category, count] of [["antique", 48], ["rifle", 108], ["handgun", 92]] as const) {
      expect(historical.filter((item) => item.category === category)).toHaveLength(count);
    }
    for (const item of historical) {
      expect(item.tags).toContain("実銃");
      expect(item.tags).not.toContain("作中モデル");
      expect(item.facts.history.sourceIds.length, item.id).toBeGreaterThan(0);
      expect(item.facts.culture.sourceIds.length, item.id).toBeGreaterThan(0);
      expect(item.sources.length, item.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("finds historical firearms by conflict, model number and Japanese aliases", () => {
    expect(search("戊辰戦争", ["歴史的な銃", "古式銃"])).toEqual([
      "enfield-p1853", "snider-enfield", "spencer-carbine", "dutch-geweer",
    ]);
    expect(search("南北戦争", ["歴史的な銃"])).toEqual([
      "spencer-carbine", "colt-army-1860", "sharps-m1859", "henry-m1860", "remington-new-army",
      "lorenz-1854", "springfield-1861", "whitworth-rifle", "burnside-carbine", "smith-carbine",
      "gallager-carbine", "maynard-carbine", "colt-1855-rifle", "colt-police-1862", "lemat-revolver", "starr-revolver",
      "joslyn-carbine", "merrill-carbine", "starr-carbine", "lindner-carbine", "warner-carbine",
    ]);
    expect(search("むらたじゅう")).toEqual(["murata-type-13"]);
    expect(search("９９式短小銃")).toEqual(["arisaka-type-99"]);
    expect(search("Ｍ１カービン", ["騎銃"])).toEqual(["m1-carbine"]);
    expect(search("Ｍ－１４ 儀仗")).toEqual(["us-m14"]);
    expect(search("Ｇｅｗ９８")).toEqual(["mauser-gew98"]);
    expect(search("トカレフ ＴＴ３３")).toEqual(["tokarev-tt33"]);
    expect(search("わるさー Ｐ３８")).toEqual(["walther-p38"]);
  });

  it("finds the historical arms by provenance, alternate names and markings", () => {
    expect(search("上田藩", ["歴史的な銃"])).toEqual(["enfield-p1853", "terry-carbine"]);
    expect(search("とらだーる")).toEqual(["rajput-toradar"]);
    expect(search("ホイールロック ザクセン")).toEqual(["saxon-wheellock"]);
    expect(search("ラッパ銃")).toEqual(["british-blunderbuss"]);
    expect(search("テリー銃")).toEqual(["terry-carbine"]);
    expect(search("", ["歴史的な銃", "針打ち式"])).toEqual(["dreyse-m1841", "chassepot-m1866"]);
    expect(search("ロス Ｍｋ３")).toEqual(["ross-mk-iii"]);
    expect(search("ＴＥＲＮＩ", ["イタリア"])).toEqual(["carcano-m1891"]);
    expect(search("トカレフ ＳＶＴ４０")).toEqual(["tokarev-svt40"]);
    expect(search("ＳＬＲ リスゴー")).toEqual(["lithgow-l1a1"]);
    expect(search("２６年式拳銃")).toEqual(["meiji-type-26"]);
    expect(search("９４式拳銃")).toEqual(["nambu-type-94"]);
    expect(search("ステアーハーン")).toEqual(["steyr-m1912"]);
  });

  it("matches historical firearms by regional names, kana and model aliases", () => {
    for (const [query, id] of [
      ["チベット 火縄銃", "tibetan-matchlock"],
      ["ジェザイル", "afghan-jezail"],
      ["てしんけ", "teschen-tschinke"],
      ["ドゥーン", "doune-flintlock"],
      ["トラップドア", "springfield-m1873"],
      ["クラッグ Ｍ１８９８", "krag-m1898"],
      ["３０年式歩兵銃", "arisaka-type-30"],
      ["Ｐ１４", "enfield-p1914"],
      ["マンリヘル Ｍ９５", "mannlicher-m1895"],
      ["ベルチェ", "berthier-m1892"],
      ["ゲベール４３", "gewehr-43"],
      ["ＭＡＳ－３６", "mas-36"],
      ["ポケットハンマーレス", "colt-1903-pocket"],
      ["ＦＮ１９００", "fn-browning-1900"],
      ["エンフィールドＮｏ２", "enfield-no2"],
    ]) {
      expect(search(query), query).toEqual([id]);
    }
    expect(search("", ["歴史的な銃", "輪燧式"])).toEqual([
      "saxon-wheellock", "teschen-tschinke", "nuremberg-puffer", "crossbow-wheellock", "axe-wheellock",
    ]);
    expect(search("", ["歴史的な銃", "直動式"])).toEqual([
      "ross-mk-iii", "mannlicher-m1895", "swiss-k31", "swiss-1889", "mannlicher-1886",
    ]);
  });

  it("distinguishes additional models, including dates that differ from their designations", () => {
    expect(search("ライヒスレボルバー")).toEqual(["reichsrevolver-m1879", "reichs-1883"]);
    expect(search("ぴーしゅちゃら")).toEqual(["bohemian-hussite"]);
    expect(search("テラ銃", ["日本"])).toEqual(["arisaka-type2"]);
    expect(search("ベビー南部")).toEqual(["nambu-baby"]);
    expect(search("ＡＰＳ", ["ソ連", "拳銃"])).toEqual(["stechkin-aps"]);
    for (const [id, year] of [
      ["girardoni-air", 1780], ["mauser-1924", 1925], ["arisaka-type2", 1943],
      ["frommer-stop", 1912], ["stechkin-aps", 1951],
    ] as const) {
      const item = items.find((entry) => entry.id === id)!;
      expect(existsInYear(item, year - 1)).toBe(false);
      expect(existsInYear(item, year)).toBe(true);
      expect(item.facts.history.sourceIds).toEqual(expect.arrayContaining(item.dateSourceIds));
    }
    expect(items.find((item) => item.id === "collier-revolver")?.introducedYear).toBeNull();
  });

  it("distinguishes historical models by aliases, category and documented dates", () => {
    expect(search("ばじょうづつ")).toEqual(["japanese-bajo"]);
    expect(search("いえろーぼーい")).toEqual(["winchester-1866"]);
    expect(search("４４式騎銃")).toEqual(["arisaka-type44"]);
    expect(search("ＶＺ５２", ["小銃"])).toEqual(["vz-52"]);
    expect(search("ＶＺ５２", ["拳銃"])).toEqual(["cz-52"]);
    expect(search("ダーティハリー", ["歴史的な銃"])).toEqual(["sw-model-29"]);
    for (const [id, year] of [
      ["swiss-vetterli", 1869], ["arisaka-type44", 1911], ["svt-38", 1939],
      ["walther-pp", 1929], ["sig-p210", 1949], ["hk-p7", 1978],
    ] as const) {
      const item = items.find((entry) => entry.id === id)!;
      expect(existsInYear(item, year - 1)).toBe(false);
      expect(existsInYear(item, year)).toBe(true);
      expect(item.facts.history.sourceIds).toEqual(expect.arrayContaining(item.dateSourceIds));
    }
    expect(items.find((item) => item.id === "japanese-ozutsu")?.introducedYear).toBeNull();
  });

  it("keeps military production dates separate from sales and service dates", () => {
    for (const id of [
      "arisaka-type-99", "colt-army-1860", "us-m14", "henry-m1860", "meiji-type-26",
      "nambu-type-94", "steyr-m1912", "remington-new-army",
      "springfield-m1873", "krag-m1898", "mannlicher-m1895", "gewehr-43",
      "mas-36", "colt-1903-pocket", "fn-browning-1900",
      "remington-8", "cetme-c", "remington-1875", "colt-1892", "french-1935a", "nambu-baby",
    ]) {
      const item = items.find((entry) => entry.id === id)!;
      expect(item.status).toBe("discontinued");
      expect(item.discontinuedYear).toBeNull();
      expect(item.facts.history.sourceIds).toEqual(expect.arrayContaining(item.statusSourceIds));
    }
    expect(search("衛兵交代式")).toEqual(["us-m14"]);
  });

  it("separates the fictional handguns from real rifles featured in games", () => {
    const handguns = search("", ["ゲーム", "作中モデル", "拳銃"]);
    const rifles = search("", ["ゲーム", "実銃", "小銃"]);
    expect(handguns).toHaveLength(8);
    expect(rifles).toHaveLength(8);
    expect(search("バイオハザード", ["ナイフ"])).toEqual(reKnives);
    expect(search("バイオハザード")).toEqual([...handguns, ...reKnives]);
    expect(search("Resident Evil")).toEqual([...handguns, ...reKnives]);
    expect(search("バイオハザード", ["拳銃"])).toEqual(handguns);
    expect(search("ＰＵＢＧ")).toEqual(rifles);
    for (const item of items.filter((entry) => entry.tags.includes("ゲーム"))) {
      expect(item.facts.culture.sourceIds.length, item.id).toBeGreaterThan(0);
      expect(item.facts.culture.text, item.id).toMatch(/『.+』/);
    }
  });

  it("finds game titles, aliases and model names together", () => {
    const re4 = ["sg-09-r", "sentinel-nine", ...re4Knives];
    expect(search("ばいおRE4")).toEqual(re4);
    expect(search("バイオハザードRE：4")).toEqual(re4);
    expect(search("ばいおRE4", ["拳銃"])).toEqual(["sg-09-r", "sentinel-nine"]);
    expect(search("レオン センチネルナイン")).toEqual(["sentinel-nine"]);
    expect(search("RE:2 クレア")).toEqual(["sls-60"]);
    expect(search("CoD Kar98k")).toEqual(["mauser-kar98k"]);
    expect(search("シージ Ash")).toEqual(["hk-g36c"]);
    expect(search("メタルギア")).toEqual(["famas-f1"]);
  });

  it("finds the same 32 knives by category, reading and tag", () => {
    const knives = filterItems(items, { ...initialFilters, category: "knife" });
    expect(knives).toHaveLength(32);
    expect(search("ないふ")).toEqual(knives.map((item) => item.id));
    expect(search("", ["ナイフ"])).toEqual(search("ないふ"));
    expect(search("サバイバルナイフ")).toHaveLength(6);
    expect(search("折りたたみ", ["ナイフ"])).toEqual(search("折り畳み", ["ナイフ"]));
    expect(search("", ["折りたたみ"])).toHaveLength(7);
  });

  it("matches knife names, materials, games and alternate spellings", () => {
    expect(search("ひごのかみ")).toEqual(["higonokami"]);
    expect(search("ＦＡＬＬＫＮＩＶＥＮ Ｆ１")).toEqual(["fallkniven-f1"]);
    expect(search("サバイバルナイフ", ["宇宙"])).toEqual(["freedom-7-knife", "apollo-13-machete"]);
    expect(search("バイオRE4", ["ナイフ"])).toEqual(re4Knives);
    expect(search("", ["折りたたみ", "真鍮"])).toEqual(["buck-110"]);
  });

  it("matches the Japanese and English names of the same game prop", () => {
    expect(search("Boot Knife")).toEqual(["re4-boot-knife"]);
    expect(search("ショートナイフ")).toEqual(search("Boot Knife"));
    expect(search("セパレート ウェイズ")).toEqual(["re4-tactical-knife", "re4-elite-knife"]);
    expect(search("バイオ９ グレース", ["ナイフ"])).toEqual([
      "requiem-hunting-knife", "requiem-makeshift-knife",
    ]);
    expect(search("ヴィレッジ 短剣")).toEqual(["village-dagger-of-deaths-flowers"]);
  });

  it("includes knives from other games under both game and fictional model tags", () => {
    expect(search("", ["ゲーム", "ナイフ", "作中モデル"])).toEqual([
      ...reKnives, "elden-black-knife", "elden-reduvia", "botw-eightfold-blade",
      "mhw-hunters-knife-iii", "valorant-blade-storm", "csgo-butterfly-knife",
    ]);
    expect(search("ＥＬＤＥＮ ＲＩＮＧ")).toEqual(["elden-black-knife", "elden-reduvia"]);
    expect(search("ブレワイ")).toEqual(["botw-eightfold-blade"]);
    expect(search("モンハン ハンターナイフ3")).toEqual(["mhw-hunters-knife-iii"]);
    expect(search("ヴァロ ジェット")).toEqual(["valorant-blade-storm"]);
    expect(search("CSGO", ["折りたたみ"])).toEqual(["csgo-butterfly-knife"]);
  });

  it("keeps related knife references within the category", () => {
    const knives = items.filter((item) => item.category === "knife");
    for (const knife of knives) {
      expect(knife.relatedIds.length, knife.id).toBeGreaterThan(0);
      for (const id of knife.relatedIds)
        expect(knives.some((other) => other.id === id && id !== knife.id)).toBe(true);
    }
  });

  it("keeps story dates, patent years and collection dates out of the year filter", () => {
    for (const id of [
      "ashford-gold-luger", "fn-scar-l", "higonokami", "swiss-officers-knife",
      "apollo-13-machete", "freedom-7-knife", "puukko", "ulu",
      "village-dagger-of-deaths-flowers", "valorant-blade-storm", "elden-black-knife",
      "dutch-geweer", "mosin-1891-30-pu",
      "rajput-toradar", "saxon-wheellock", "british-blunderbuss", "terry-carbine",
      "sharps-m1859", "remington-new-army",
      "tibetan-matchlock", "afghan-jezail", "teschen-tschinke", "doune-flintlock",
      "berthier-m1892", "enfield-no2",
    ]) {
      const item = items.find((entry) => entry.id === id)!;
      expect(item.introducedYear).toBeNull();
      expect(item.dateSourceIds).toEqual([]);
    }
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
      ["sg-09-r", 2023], ["mauser-kar98k", 1935], ["steyr-aug", 1977],
      ["remington-m24", 1988], ["simonov-sks", 1949],
      ["fallkniven-f1", 1995], ["morakniv-garberg", 2016], ["laguiole", 1829],
      ["opinel-no-8", 1897], ["buck-110", 1964], ["csgo-butterfly-knife", 2014],
      ["enfield-p1853", 1853], ["snider-enfield", 1866], ["spencer-carbine", 1863],
      ["murata-type-13", 1880], ["arisaka-type-99", 1939], ["mauser-gew98", 1898],
      ["martini-henry", 1871], ["m1-carbine", 1941], ["us-m14", 1957],
      ["nagant-m1895", 1895], ["tokarev-tt33", 1933], ["walther-p38", 1938],
      ["lebel-1886-93", 1893], ["colt-army-1860", 1860],
      ["dreyse-m1841", 1840], ["chassepot-m1866", 1866], ["henry-m1860", 1860],
      ["ross-mk-iii", 1910], ["carcano-m1891", 1891], ["tokarev-svt40", 1940],
      ["lithgow-l1a1", 1960], ["meiji-type-26", 1893], ["nambu-type-94", 1934],
      ["steyr-m1912", 1912],
      ["springfield-m1873", 1873], ["krag-m1898", 1898], ["arisaka-type-30", 1897],
      ["enfield-p1914", 1916], ["mannlicher-m1895", 1896], ["gewehr-43", 1943],
      ["mas-36", 1936], ["colt-1903-pocket", 1903], ["fn-browning-1900", 1900],
      ["reichsrevolver-m1879", 1879],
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
