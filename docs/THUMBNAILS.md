# サムネイルの作成記録

2026年12月29日から31日までに、Codex内蔵の画像生成ツール（imagegen）で図版62枚を作成しました。各図版から切り出した491点と、個別に描いた古式銃36点、拳銃92点、小銃96点、ナイフ16点、加熱式タバコの機器2点の余白を調整し、720×405ピクセルのWebP形式で保存しました。保存先は`src/assets/thumbnails/<資料ID>.webp`です。

## 出所と利用範囲

全733点は創作用のイメージ図です。図鑑で資料を見分けるために使います。メーカーの写真や第三者の画像素材は使用していません。図に描いた意匠や色、寸法を考証の根拠にしないでください。

生成物の権利については、[OpenAIの利用規約](https://openai.com/policies/terms-of-use/)の「Ownership of content」と[サービス契約](https://openai.com/policies/services-agreement/)の第4条を確認しました。OpenAIとの関係では、適用法が認める範囲で利用者または契約者が出力を所有します。この記録は各メーカーからの商標の使用許諾を示すものではありません。

アプリでは同梱の画像を読み込みます。実行時に画像生成サービスへの通信は発生しません。資料JSONや設定帳の保存形式は変わりません。

## 図版1〜9・12〜15・19〜22・24・25・27・28・31・32・35〜37・39〜51・54〜62の生成プロンプトの共通部分

各図版のプロンプトは、共通部分の後に図版ごとの本文を続けたものです。資料IDは図版の左上から、各行の左、右の順に並べています。

```text
Use case: scientific-educational
Asset type: a single 2-column × 4-row atlas of 8 object illustrations for an adult cultural history museum index.
Create a high resolution portrait sheet, 4:5 aspect ratio. Exact rectilinear grid, TWO columns, FOUR rows, equal landscape cells. Every subject completely isolated at the center of its own cell, with generous breathing room on all sides for slicing. No overlaps. Centers at 25% and 75% of image width, 12.5%, 37.5%, 62.5%, 87.5% of height. No visible dividers or frames, no caption, no numbers, no writing outside objects, no signature. Single uninterrupted pale warm ivory watercolor paper ground all across the sheet. No horizon. Each depicted specimen occupies about 76% of its cell height or 74% of cell width, whichever fits, shown in full. Include a subtle short grey umber contact shadow immediately underneath.
Style: exceptionally detailed vintage Japanese illustrated encyclopedia plates, precise fine sepia ink outlines, controlled cross hatching, naturalistic colored gouache and transparent watercolor washes, crisp edges, tactile paper grain, directional overhead left light, convincing volume, accurate materials, high legibility at small sizes. Objective, restrained and informational. No advertising, no people, no flame, no smoke, no scenery or decorative extras. All shapes and designs are original illustrative interpretations, no copying commercial logos.
```

## 図版1

`seven-stars`、`hope-10`、`mevius`、`camel`、`winston`、`salem`、`silk-cut`、`sobranie`

```text
Draw individual small historical cigarette cartons upright viewed at slight three-quarter angle from a little above, showing front, narrow side and top flap, folded paper seams. Each box looks distinct. Vary angle left and right slightly. For each carton, place one or two unlit paper cigarettes lying diagonally on ground close to base, not obscuring design. Only the quoted words in simple legible period typesetting on the package, no invented letters, no slogans. Follow EXACT row order left then right.
Row 1 left: Ivory carton densely patterned with charcoal tiny stars, one larger gold outlined star, dark serif “Seven Stars” on the front.
Row 1 right: Narrow compact half-size ivory carton, striking navy blue archer bow and arrow motif, small red accent, “HOPE” in blue.
Row 2 left: Deep cobalt blue carton with a broad silver and sky-blue arcing curve, white “MEVIUS”.
Row 2 right: Sand ochre vintage carton with painted dark brown one-humped camel in a desert landscape and blue “CAMEL”.
Row 3 left: Bright vermilion red upper half with tiny white flying bird, ivory lower half, white “Winston”.
Row 3 right: Forest-green and cream carton with green landscape foliage fading upwards to white, green “Salem”.
Row 4 left: White carton with a vivid single diagonal torn slash of deep purple silk, purple “Silk Cut” at base.
Row 4 right: Black carton with thin ornamental gold border, small crimson oval crest and gold “SOBRANIE”, two unlit black paper cigarettes with gold filter tips.
```

## 図版2

`marlboro`、`peace`、`lucky-strike`、`pall-mall`、`gauloises`、`john-player-special`、`west`、`backwoods`

```text
Draw individual small historical cigarette cartons upright viewed at slight three-quarter angle from a little above, showing front, narrow side and top flap, folded paper seams. Each box looks distinct. Vary angle left and right slightly. For each carton, place one or two unlit paper cigarettes lying diagonally on ground close to base, not obscuring design. Only the quoted words in simple legible period typesetting on the package, no invented letters, no slogans. Follow EXACT row order left then right.
The final bottom-right cell alone is a rustic cigar pouch instead of a carton.
Row 1 left: Ivory carton with a bold red geometric angled roof motif at the top, small gold seal and black “Marlboro”.
Row 1 right: Dark midnight navy carton, thin gold ornament, a fine gold dove in flight carrying an olive branch above gold script “Peace”.
Row 2 left: Bone white carton, a red circle edged in thin gold and dark green rings, black “LUCKY STRIKE” across the circle.
Row 2 right: Deep garnet-red carton with small heraldic shield and fine ivory borders, white serif “PALL MALL”.
Row 3 left: French blue paper soft pack with large navy winged helmet illustration, “GAULOISES”.
Row 3 right: Black carton with a very fine double border in gold and large gold serif letters “JPS”.
Row 4 left: Silver-grey carton with black band, small angular red corner and bold black “West”.
Row 4 right: Weathered ochre and brown flexible foil tobacco pouch with a mountain scene and printed “Backwoods”, with two short rustic irregular rolled brown leaf cigars lying in front, ragged ends, no paper cigarettes.
```

## 図版3

`cohiba-cuba`、`montecristo-cuba`、`romeo-julieta-cuba`、`partagas-cuba`、`h-upmann-cuba`、`hoyo-monterrey-cuba`、`trinidad-cuba`、`bolivar-cuba`

```text
Eight Cuban cigar specimens. Each cell is an independent object study of UNLIT intact rolled leaf cigars, no cartons or props unless specified. Rich dark tobacco wrapper leaves with delicate veins, mottled texture, diagonal seams and visible cut leaf cross-sections; illustrate the paper band around each cigar in distinct saturated colors, tiny intricate engravings of gold on paper. No need for readable text. Give the specimens different thicknesses, lengths and viewpoints. Do not mix the cells. Row order left then right.
Row 1 left: Two dark long robust cigars in parallel angled up to right. Bands with black and white checkerboard rows, yellow lower strip, gold profile cameo head.
Row 1 right: Three slim cinnamon-brown cigars fanned to the left with chocolate brown bands, small cream triangular sword insignia and white outlines.
Row 2 left: A rectangular red dyed wooden presentation case with gold trim lying flat behind a single brown cigar with a broad red and cream oval gold-edged band, angled upwards to the right.
Row 2 right: One thick oily dark reddish brown torpedo cigar with clearly tapered pointed head to the left, red and antique gold wide band with black medallion.
Row 3 left: Two medium cigars resting at a slant across a slim pale cedar box with engraved gold medal designs. Warm brown, cream and gold bands.
Row 3 right: Two short chunky thick light chestnut robusto cigars with white paper bands with red ovals and gold line borders, at slight angles with large round ends facing camera.
Row 4 left: A very slender long cigar, small twisted pigtail tip and a short companion cigar, golden ocher bands with black geometric interlocking lines.
Row 4 right: One stout dark brown cigar diagonally placed, prominent yellow and gold band with small oval cameo portrait bordered in deep red and gold.
```

## 図版4

`punch-cuba`、`ramon-allones-cuba`、`por-larranaga-cuba`、`fonseca-cuba`、`borkum-riff`、`koiki`、`kikyo-kizami`、`kaloud-lotus-i-plus`

```text
Row 1 and 2 are unlit Cuban cigar specimens, mottled wrapper leaves with fine veins and diagonal seams, very detailed and distinct colored paper bands. Rows 3 and 4 are different objects. Avoid lettering unless specified, no invented text. Draw in slight three-quarter view, seen from a little above. Center each self-contained group in its own cell. Exact order:
Row 1 left: Two chestnut cigars with red and gold bands lying diagonally in front of a partially open cedar cigar box with an engraved vintage pastoral scene on inside lid.
Row 1 right: A green and gold ornate heraldic labeled wooden box with a prominent embossed shield, one dark broad brown cigar with a green, red and gold band resting in front.
Row 2 left: Three medium caramel colored cigars in a loose fan with gleaming monochrome metallic gold embossed bands, bare brown tobacco wrapper.
Row 2 right: Two full length cylindrical cigars distinctively wrapped entirely in folded translucent white tissue paper, thin red and gold oval bands worn outside the white paper; one has a little tobacco exposed at foot.
Row 3 left: A squat rectangular honey brown soft pipe tobacco pouch, illustrated sailing ship, “BORKUM RIFF” on dark label, small loose shreds of brown pipe tobacco at its base.
Row 3 right: A small traditional Japanese ivory and golden yellow paper box of finely shredded tobacco, vertical black calligraphy “小粋” with an indigo brushstroke and a red seal. Small pile of very fine golden thread-like cut tobacco to the right.
Row 4 left: A vintage Japanese faded lilac tobacco paper packet with a hand-painted purple five-point bellflower, folded creased ends, no text. A pinch of hair-fine shredded dark tobacco on a fold of rice paper beside it.
Row 4 right: Shisha heat management accessory ONLY: shallow round silvery machined aluminum cup with scalloped side vents and matching slightly lifted slotted metal lid with small black handle projecting to right, no glass or hose.
```

## 図版5

`peterson-system`、`savinelli-churchwarden-921`、`macarthur-five-star`、`meerschaum-pipe`、`rau-kiseru`、`nobe-kiseru`、`al-fakher-two-apples`、`al-fakher-mint`

```text
Rows one and two depict four individual unlit historical smoking pipes seen from a little above with bowl on left, stem to upper right in each. Row three has two Japanese kiseru, each a single slender rod with a tiny cup at one end. Bottom row has two different sealed tins of shisha flavors. No lettering. Please center each entire object by itself, all tips in frame. Exact order:
Row 1 left: Deep bent short chunky Irish briar pipe, polished walnut brown curved round bowl with beautiful flame grain, broad bright silver shank ferrule and black upturned vulcanite stem.
Row 1 right: A long churchwarden pipe, small smooth warm reddish brown briar bowl and extraordinarily long thin gracefully arched curving glossy black stem. Full length visible.
Row 2 left: Rustic corncob pipe with tall upright cylindrical pale yellow cob bowl, kernel texture, plain wooden shank and short black bent mouthpiece.
Row 2 right: An ivory white meerschaum pipe, carved floral filigree relief on ornate bulbous bowl, translucent honey amber curved stem.
Row 3 left: A long slender Japanese kiseru pipe lying diagonally. Brass mouthpiece at bottom left, straight warm bamboo tube with nodes in middle and golden curved neck with a tiny upward open metal cup on right end.
Row 3 right: Entirely silver Japanese nobe kiseru pipe, one continuous thin metal rod decorated with engraved dark chrysanthemum scrollwork, tapered silver mouthpiece left, curved to a very small upright silver bowl on right end.
Row 4 left: A lidded short round red and forest-green shisha tobacco tin with gold rim and a pair of red and green apples beautifully painted on the front label.
Row 4 right: Black and emerald green cylindrical shisha tobacco jar, ridged black screw lid, a small golden crown above finely painted mint leaves on green label.
```

## 図版6

`wookah-mini-smooth-oak`、`vaporesso-xros4-mini`、`uwell-caliburn-g3`、`uwell-caliburn-gk3`、`aspire-nautilus3s`、`ploom-x`、`iqos-iluma-i`、`glo-hyper`

```text
Watercolor studies of eight small modern functional objects in three-quarter views. Strictly no written text or promotional language. Distinct realistic instrument proportions, machined metal edges, smoked translucent plastic, textured wood or cut glass. Precise reflections. Each subject occupies its own equal space; no accessories unless requested. Exact order:
Row 1 left: Complete small shisha hookah on a squat clear cut-glass vase, short turned light oak wooden column, steel tray and small clay top bowl. A single black leather hose curls around the base to one side.
Row 1 right: One slim straight pod vape with narrow ribbed blue-grey anodized aluminum body and short flattened translucent black mouthpiece, tiny indicator near base, leaning diagonally to the right.
Row 2 left: One straight tall thin gunmetal gray pod vaporizer leaning diagonally left with glossy flattened black mouthpiece, tiny dark OLED display and round button on front.
Row 2 right: A small flat rectangular olive grey pocket pod device with large glossy square black LCD panel, rounded corners, tiny black mouthpiece protruding at top LEFT corner, subtle bronze trim. Body height to width ratio 1.5:1.
Row 3 left: ONLY a small stainless steel cylindrical atomizer tank with open honeycomb perforated metal sleeve showing clear glass inside, knurled chrome base airflow adjustment ring, short black mouth tip. No battery.
Row 3 right: One buttonless smooth compact pebble-like silver-grey heated tobacco device, rounded rectangular body with a glossy graphite curved front panel, tiny slit LED, dark oval opening on flat top, thickness visible. No protruding tip.
Row 4 left: A two-part teal blue heated tobacco device: A closed metallic teal tall rounded rectangular charging case standing upright AND a separate very slender matching straight cylindrical teal pen-like holder with subtle touch display leaning against it.
Row 4 right: One slim tall dark olive brushed metal oblong rectangular heat device, rounded edges, circular black button with subtle indicator ring near top front, oval top opening, black lower section. No mouthpiece.
```

## 図版7

`hi-lite`、`wakaba`、`echo`、`golden-bat`、`uruma`、`cabin`、`caster`、`pianissimo-aria`

```text
Draw individual small Japanese cigarette packets from different eras upright viewed at slight three-quarter angle from a little above, showing front, narrow side and top flap, folded paper seams. Each box looks distinct. Vary angle left and right slightly. For each carton, place one or two unlit intact paper cigarettes lying diagonally on ground close to base, not obscuring design. Only the quoted words in simple legible period typesetting on the package, no invented letters, no slogans. Follow EXACT row order left then right.
Row 1 left: Light bright azure blue and white box. Large blue field with white lowercase italic “hi-lite”, a thin gold rule and tiny red and gold emblem.
Row 1 right: Pale lime-green soft paper pack, a white angled panel and a dark green abstract pair of seedling leaves. Black lowercase “wakaba”.
Row 2 left: Vivid orange soft packet with fine darker thin vertical stripes and a horizontal brown ribbon band, white lowercase word “echo”.
Row 2 right: Faded dark green vintage soft paper pack, ornamental antique gold border, a large illustrated golden bat with outstretched wings, small serif “GOLDEN BAT”. Two unfiltered white paper cigarettes.
Row 3 left: Soft pack in ivory and crimson, thin dark blue pinstripes, with two dark blue seahorse motifs and red Japanese hiragana “うるま”.
Row 3 right: Classic rich wine-red box with broad burgundy horizontal band under gold line and thin white edges, white tall condensed “CABIN”.
Row 4 left: Light ivory box with a cobalt outlined deep blue heraldic crest in the upper center and thin muted red line. Elegant large navy “CASTER”.
Row 4 right: Tall slim white carton, pale turquoise translucent panes in a geometric pattern, slender blue serif word “Pianissimo”. One thin white paper cigarette.
```

## 図版8

`shikishima-1904`、`yamato-1904`、`asahi-1904`、`yamazakura-1904`、`star-1904`、`cherry-1904`、`lily-1904`、`camellia-1904`

```text
Eight distinct cigarette packets from early 1900s Japan. Individual softly creased paper packages lying flat, seen at three-quarter angle from slightly above with letterpress printing on the face, horizontal landscape format in most cases, restrained Meiji 1904 era Japanese woodblock printed patterns. In each cell there are two slender white unlit cigarettes with paper ends lying very close to the base, no modern filter tips. Avoid modern branding, no Western flip top boxes. No lettering except the titles quoted in each instruction. All motifs are original historical interpretations. Follow exact order left then right.
Row 1 left: Cream paper horizontal pack with a deep purple ornate guilloche border and a small Japanese mountain with the sun, brush ink kanji “敷島”.
Row 1 right: Rectangular ivory horizontal packet with dark vermilion and gold fine waves around the edges, a wooden sailing ship, and bold “大和”.
Row 2 left: Pale rectangular packet decorated with a large circular red sun rising above navy blue stylized waves and black ink “朝日”.
Row 2 right: Horizontal flat pale pink pack with a single branch of Japanese mountain cherry blossoms in deep rose and olive, small Japanese “山桜”.
Row 3 left: Antique navy blue and cream paper pack with a large gold five pointed star within a round medallion, fine engraving and “STAR”.
Row 3 right: Cream horizontal cigarette packet with a maroon border, botanical illustration of a pair of cherries with green leaves and large red serif “CHERRY”.
Row 4 left: Slim olive green antique paper packet with elaborate engraved white lilies, thin mustard gold rule at border, old style serif “LILY”.
Row 4 right: Landscape format warm ivory flat paper packet with muted teal fine geometric border, two red camellia blossoms with waxy deep green leaves, no text.
```

## 図版9

`natural-american-spirit`、`kent`、`kool`、`newport`、`virginia-slims`、`old-gold`、`davidoff-premium-line`、`fortuna`

```text
Draw individual small historical cigarette cartons upright viewed at slight three-quarter angle from a little above, showing front, narrow side and top flap, folded paper seams. Each box looks distinct. Vary angle left and right slightly. For each carton, place one or two unlit paper cigarettes lying diagonally on ground close to base, not obscuring design. Only the quoted words in simple legible period typesetting on the package, no invented letters, no slogans. Follow EXACT row order left then right.
Row 1 left: Muted turquoise packet, small rust red circle with an abstract feather detail, black serif “NATURAL AMERICAN SPIRIT”.
Row 1 right: Ivory and silver white box, tiny blue and gold crown ornament over wide blue serif “KENT”, thin blue baseline.
Row 2 left: Dark green top panel with large white “KOOL”, pale cream lower half with a small gold horizontal line and green forest pattern.
Row 2 right: Ridged seafoam green box with broad white top and black serif “Newport” and thin gold line.
Row 3 left: Tall extra slim ivory carton with decorative narrow vertical bands in wine red, gold and olive, dark brown narrow serif “VIRGINIA SLIMS” one single thin unlit white cigarette.
Row 3 right: Golden yellow 1930s soft pack with red and black circular art deco ornamental border and black lettering “Old Gold”. Two unfiltered white paper cigarettes.
Row 4 left: Extra tall burgundy packet with a single subtle gold raised medallion and gold cursive “Davidoff”, straight long white paper cigarettes.
Row 4 right: A red and white Spanish soft pack with red and navy geometric top band, wide red field near bottom and bold navy serif “FORTUNA” in the white center.
```

## 図版10・11・16〜18・23・26・29・30・34・38の共通部分

銃・護身具の244点にも、上記の「出所と利用範囲」を適用します。図版10・11・16〜18・23・26・29・30・34・38には次の共通部分に各図版の本文を続けたプロンプトを使いました。

```text
Use case: scientific-educational
Asset type: one high resolution 4:5 portrait museum plate for a Japanese illustrated encyclopedia of props for fiction. TWO columns and FOUR rows of isolated studies. Exact regular layout of eight equally sized invisible landscape cells, one complete specimen centered in each. Centers at x=25% and 75%, y=12.5%, 37.5%, 62.5%, 87.5%. No borders, no lines between cells, no lettering, no text, no captions or numbers. A single uninterrupted warm ivory watercolor paper background without horizon. Each specimen occupies about 76% of its cell width or 68% of its height, whichever fits, with blank space around all four edges. Subtle short umber contact shadows.
Style: exquisite vintage Japanese naturalistic encyclopedia, fine sepia pen contours, precise hatching with detailed colored gouache and transparent watercolor washes, delicate paper grain, realistic proportions and materials, light from upper left. Objective, historical museum inventory, never dramatic or promotional. No people, violence, scenes, ammunition, accessories, diagrams, logos, signatures or other extras.
```

## 図版10

`colt-saa`、`colt-navy-1851`、`colt-m1911`、`luger-p08`、`winchester-1873`、`garand-m1`、`japanese-matchlock`、`boutet-flintlock`

```text
Depict eight inactive historical firearms as museum artifacts, side profiles, barrel to LEFT, shown whole. Exact order:
Row 1 left: 1873 Colt Single Action Army Peacemaker revolver, dark blued metal, rounded reddish brown walnut grip, fluted cylinder, classic long barrel.
Row 1 right: 1851 Colt Navy percussion revolver, long octagonal barrel, ornate dark engraved steel, narrow gold inlaid flourishes and polished wooden grip.
Row 2 left: Colt M1911 from 1911 dark blued finish with brown checkered wood grip and its two smooth diamond motifs.
Row 2 right: German Luger P08 with slender projecting barrel, dark blued metal, steeply slanting brown wooden grip.
Row 3 left: Winchester Model 1873 lever action rifle, rich walnut stock, dark iron, full length, slightly diagonal.
Row 3 right: M1 Garand WW2 American rifle, oiled brown wood almost to tip, grey steel, full length, slightly diagonal.
Row 4 left: Japanese Edo period tanegashima matchlock long gun with short curved wooden butt, long dark barrel, brass details, full length diagonal.
Row 4 right: French Nicolas Noel Boutet double barreled flintlock sporting shotgun around 1800 with parallel barrels and carved brown wood with small golden ornaments, slightly angled overhead allowing both barrels to be seen, full length diagonal.
```

## 図版11

`jitte`、`tessen`、`wrexham-buckler`、`indian-dhal`、`kusari-katabira`、`soft-body-armor`、`metropolitan-whistle`、`raymay-ebb141`

```text
Depict eight historic and modern personal protection objects. Exact row order:
Row 1 left: Japanese Edo jitte, a single long straight iron rod with one small hooked side prong at its hilt, cord wrapped navy handle ending in a short russet tassel, full length, diagonal.
Row 1 right: Japanese tessen folding fan, open in a beautiful arc, black iron outer sticks, tan inner ribs and plain cream paper.
Row 2 left: Welsh Renaissance circular buckler, central raised iron dome, concentric rows of metal studs on dark brown leather, edge bound in iron, slightly tilted view.
Row 2 right: Indian dhal circular shield, black lacquered hide, FOUR prominent round golden bosses arranged in a square, intricate gold floral vine decoration. Slightly tilted view.
Row 3 left: Edo Japanese armor shirt laid out flat, full length sleeves, dark fine chainmail and small rectangular iron plates stitched on indigo cloth, front view.
Row 3 right: plain modern sleeveless soft body armor vest of dark slate blue fabric with simple broad waist straps, no markings, front view.
Row 4 left: 19th century English Metropolitan police whistle, a single short tubular silver nickel whistle with a little round attachment ring at one end, angled view.
Row 4 right: small contemporary Japanese personal safety alarm key fob, rounded blue plastic case with little perforated speaker grille, black attachment strap on top, short pull loop on bottom. Three quarter view.
```

## 図版12

`cuaba-cuba`、`san-cristobal-de-la-habana-cuba`、`quai-dorsay-cuba`、`sancho-panza-cuba`、`vegueros-cuba`、`diplomaticos-cuba`、`vegas-robaina-cuba`、`la-gloria-cubana-cuba`

```text
Eight Cuban cigar specimens. Each cell is an independent object study of UNLIT intact rolled leaf cigars, no cartons or props unless specified. Rich dark tobacco wrapper leaves with delicate veins, mottled texture, diagonal seams and visible cut leaf cross-sections; illustrate the paper band around each cigar in distinct saturated colors, tiny intricate engravings of gold on paper. No need for readable text. Give the specimens different thicknesses, lengths and viewpoints. Do not mix the cells. Row order left then right.
 Leave the middle gutter and the space between rows entirely clear. No captions or writing on the paper. Follow this exact arrangement:
Row 1 left: One dark mahogany, DOUBLE TAPERED cigar, a long spindle with bulbous middle and clearly narrowed pointed ends on BOTH sides, diagonal from lower left to upper right. Royal blue elliptical band with fine antique gold leaf ornament and a white edge.
Row 1 right: A short stout caramel brown cigar at a diagonal in front of a small low rectangular cedar case, with a yellow cream label featuring a miniature etched harbor fortress. The band is ivory, green, crimson and gold with a tiny maritime vignette.
Row 2 left: Two warm honey-brown cigars of noticeably different lengths crossing slightly, one stout and one longer, wide copper orange bands framed in pale gold with intricate geometric ornaments and a small oval cartouche.
Row 2 right: Single long slender straight chestnut cigar with a simple dark brown band outlined in cream with tiny serif letters SP, resting on the lid of a low slim natural cedar sleeve bearing a fine ink sketch of a windmill.
Row 3 left: Open squat, square metal tin of upright short leaf cigars viewed obliquely from above, with a brushed silver body and saturated mint green decorative label featuring a bold black letter V. A single short brown cigar with an emerald green and black band in front.
Row 3 right: Pair of slightly different medium brown rolled leaf cigars angled toward the lower right, one torpedo ended, one straight, burnt orange and antique gold bands with large burgundy octagonal framed D monograms.
Row 4 left: A full-bodied dark chocolate cigar and a slimmer medium-brown cigar in a shallow V. Ornate wine-red and ivory bands with an etched golden sun over rows of cultivated land. No box.
Row 4 right: Three very slim, long reddish chestnut brown cigars staggered parallel at a shallow diagonal, small intricate gold and yellow paper bands with ruby oval centers and scalloped filigree edging.
```

## 図版13

`joya-antano`、`padron-1964`、`fuente-opus-x`、`la-aurora-preferidos`、`villiger-kiel`、`toscano-classico`、`cao-brazilia`、`oliva-melanio`

```text
Eight distinct cigar specimens from different countries. Each cell is an independent object study of UNLIT intact rolled leaf cigars, no cartons or props unless specified. Rich dark tobacco wrapper leaves with delicate veins, mottled texture, diagonal seams and visible cut leaf cross-sections; illustrate the paper band around each cigar in distinct saturated colors, tiny intricate engravings of gold on paper. No need for readable text. Give the specimens different thicknesses, lengths and viewpoints. Do not mix the cells. Row order left then right.
 Leave the middle gutter and the space between rows entirely clear. No captions or writing on the paper. Follow this exact arrangement:
Row 1 left: One very thick short dark brown cigar lying diagonally with an ornate crimson and antique gold band, oval cream medallion with stylised volcano and two green leaves, a small second red band at the foot. No other object.
Row 1 right: Two rectangular BOX-PRESSED cigars side by side showing pronounced flat sides and square cut faces. One dark brown, one lighter caramel. Narrow tan cream, bronze and dark chocolate square bordered bands with one small printed number 1964.
Row 2 left: One reddish brown straight cigar across a closed narrow warm cedar case. An ornate wide red, black and burnished gold lace band with an elaborate red X motif inside an oval.
Row 2 right: A single plump, dark DOUBLE FIGURADO cigar with distinctly tapered ends, a gold band with a tiny lion motif, in front of two shiny cigar-shaped metal tubes, one sapphire blue and one ruby red, rounded pointed ends and minimal engraved gold scroll work.
Row 3 left: Three very slender cinnamon-brown tipped cigars with short slim off-white projecting quill-like mouthpieces. They lie in a narrow fan over a little flat, yellow and dark blue paper packet with fine traditional patterns. No filters.
Row 3 right: Two slim rustic Italian dark wrinkled cigars, unbanded, spaghetti western style rough twisted appearance, slightly uneven and tapered at both ends, lying in front of a flat, slim cream and dark red paper sleeve with a tiny etched Tuscan cityscape.
Row 4 left: One extra stout cylindrical espresso-brown cigar at an angle, prominent vivid emerald green band, golden yellow star details, blue diamond center monogram. A second, shorter parallel cigar beside it.
Row 4 right: Single long, rectangular box-pressed figurado cigar with sharply pressed corners and curved narrowing ends on both sides. Medium brown wrapper and TWO ornate adjacent bands of gold, dark burgundy and red, tiny oval ivory V. Diagonal from bottom right to top left.
```

## 図版14

`pipe-billiard`、`pipe-apple`、`pipe-bulldog`、`pipe-rhodesian`、`pipe-dublin`、`pipe-volcano`、`pipe-poker`、`pipe-cherrywood`

```text
Exactly eight UNLIT empty vintage tobacco pipes, one single complete pipe in each cell. Each is a DIFFERENT pipe shape; follow silhouette instructions particularly carefully. Show the left bowl upright with visible empty dark aperture in slight three-quarter side profile, mouthpiece to the RIGHT. Keep stems long enough but shown whole. True to historical pipe anatomy. Emphasize characteristic cross-sections of wooden shanks and rich fine briar grain. Most pipes have straight horizontal stems, draw very clear differences in their bowl geometry. No lettering or accessories.
Row 1 left: Classic straight Billiard. An upright tall softly convex, near cylindrical reddish chestnut briar bowl with rounded heel, round horizontal wooden shank as long as bowl height, then a long tapered glossy black straight mouthpiece.
Row 1 right: Apple. Very ROUND apple-shaped, plump spherical bowl with gently flattened top, golden blonde smooth briar with golden birds-eye grain, slender horizontal round shank, thin silver band, straight translucent dark reddish amber stem.
Row 2 left: Straight Bulldog. Crimson polished briar bowl like two cones joined at their wide bases. Distinct sharply angled shoulder with TWO fine grooves encircling its widest point, narrowing to rim above. A straight DIAMOND cross-section shank and black faceted stem, sharp raised horizontal ridge down middle of shank, contrasting facets.
Row 2 right: Bent Rhodesian. A broad low double-cone bowl tapering above and below paired incised horizontal grooves circling the sharp waist. Dark walnut brown sandblasted wood, warm polished rim. ROUND smooth thick cylindrical shank and bent glossy black mouthpiece sweeping up to right.
Row 3 left: Straight Dublin. TALL INVERTED CONE bowl visibly flaring OUTWARD to a WIDE flat rim, slender narrow heel. Honey-brown vertical flame grain. Slim horizontal shank and straight jet-black tapered mouthpiece.
Row 3 right: Volcano. Dramatic MOUNTAIN shape: small top aperture, inward curving concave sides flaring to a very wide flat circular BASE with a sharp ridge. Dark chocolate craggy textured briar sides with a smooth brown base edge, slim amber collar and gently bent black stem.
Row 4 left: Straight Poker. Stark vertical geometric cylindrical bowl cut flat across BOTH top AND bottom like an upright drum. Perfectly flat broad base sits upright on paper. Deep burgundy coarse rustication. Shank and straight black saddle stem horizontal emerging one third up side of cylinder like a gavel.
Row 4 right: Cherrywood. Upright chunky cut tree stump bowl with broad FLAT bottom resting on paper, pale smooth rim above cinnamon bark-textured cylindrical body. Wooden shank angled UPWARDS from middle side of bowl, brass ring, black curved bent stem that levels out to right.
```

## 図版15

`pipe-canadian`、`pipe-lovat`、`pipe-acorn`、`pipe-prince`、`pipe-oom-paul`、`pipe-calabash`、`pipe-cutty`、`pipe-cavalier`

```text
Precisely eight different antique tobacco smoking pipe specimens, UNLIT and empty, shown individually. Each cell contains only ONE complete tobacco pipe with bowl on the LEFT and mouthpiece tip at RIGHT, in near side profile from slightly above so that each bowl opening is visible. Vary geometry carefully according to the exact names and silhouettes. Highest priority is recognizably distinct shape of each type of pipe. True to historical anatomy, clear material junctions and rich natural woodgrain. No lettering or accessories.
Row 1 left: A classic Canadian pipe. Modest upright cylindrical Billiard bowl with gently rounded heel. A very LONG horizontally flattened OVAL wooden shank (twice bowl height!) leading to a very SHORT evenly tapered straight black mouthpiece. Honey golden smooth briar extends for 80% of length, black only for last 20%.
Row 1 right: Classic Lovat. Upright cylindrical bowl with rounded heel, a long perfectly ROUND cylindrical straight reddish-brown briar shank longer than bowl height. A very short black SADDLE stem with a pronounced abrupt step down to a flat bite near right end. Dark mahogany fine sandblast, narrow silver collar.
Row 2 left: Acorn. A full flared reddish blond bowl like an acorn, swelling near its rounded rim and then tapering to a conspicuous rounded pointed spur hanging well BELOW the shank. Smooth striped wood, a slender, gently rising shank, dark curved mouthpiece.
Row 2 right: Prince shape. A low, very flattened, squat round polished dark plum wood bowl like a tomato. Short slim shank with narrow silver band, VERY LONG thin tapering black stem, with a very delicate downward curve near tip.
Row 3 left: A full bent Oom Paul Hungarian. Tall deep cylindrical dark chestnut bowl with black rustication. A deep, narrow U shape: shank runs almost VERTICALLY back UP parallel just beside bowl. Glossy black mouthpiece bends in a tight arch over to right like a shepherd's crook, tip near level of rim.
Row 3 right: Traditional gourd Calabash pipe. Large creamy white porcelain-like meerschaum insert with domed mushroom rim overhangs the top of a broad rich yellow ochre hollow gourd tapering to a small neck curled sharply UP to right like a horn. Short curved black mouthpiece with silver ferrule.
Row 4 left: An antique white clay Cutty pipe, ONE PIECE of ivory white fired clay (no black). Small delicate egg-shaped bowl leaning prominently forward towards LEFT, a clearly visible little protruding downward clay peg or spur UNDER bowl, long thin straight off-white clay stem to right.
Row 4 right: A traditional Cavalier pipe. Reddish smooth upright wood bowl visibly branches upward from a diagonal cylindrical shank like the letter Y. The thick wooden shank slopes STEEPLY from bottom left to upper right and visibly continues PAST and BELOW heel of bowl to terminate in a conspicuous removable round silver drain cap at BOTTOM LEFT. Bent black stem on upper right.
```

## 拳銃のイラスト8点

`mauser-c96`、`walther-ppk`、`browning-hi-power`、`webley-mk-vi`、`nambu-type-14`、`glock-17`、`colt-python`、`beretta-m9`

握りの輪郭や金属の色、木目を資料ごとに描き分けた独自のSVGイラストです。図版16の余白から作った紙地と重ねてWebPに変換しました。

## 図版16

`lee-enfield-smle`、`springfield-m1903`、`m16a1`、`ak-47`、`arisaka-type-38`、`baker-rifle`、`brown-bess`、`pennsylvania-longrifle`

```text
Eight inactive historical museum long guns, broad side profiles, barrels to LEFT. Full length each: absolutely no cropped tips or stocks. Place each diagonally rising 18 degrees from lower left to upper right within its cell, filling roughly 83% of cell width. Leave room around all sides. No slings, bayonets, ammunition, accessories or labels. Exact order:
Row 1 left: British Lee-Enfield SMLE Mk III* rifle, chestnut full-length wooden stock, short box magazine, blunt dark metal nose cap and brass butt.
Row 1 right: American Springfield M1903 rifle, dark walnut fore-end ending well before its slim protruding dark steel barrel.
Row 2 left: 1960s American M16A1 rifle, iconic triangular handguard and integral carry handle, short straight box magazine, fixed solid black synthetic stock and charcoal grey metal.
Row 2 right: Soviet AK-47 rifle, distinctive long curved dark magazine and honey brown wooden handguards, reddish solid wood stock.
Row 3 left: Japanese Arisaka Type 38 long rifle with golden brown slender straight wooden stock and dark barrel, finger groove and no protruding magazine.
Row 3 right: British Baker flintlock rifle with short thick walnut stock with rectangular brass patch box in butt and brass fittings.
Row 4 left: 18th century British Long Land Pattern Brown Bess flintlock musket, very long full mahogany brown wood stock, bright steel barrel end, swan neck lock and brass furniture.
Row 4 right: ornate 18th-century Pennsylvanian flintlock longrifle: striped tiger-maple wood, curved drop butt with long decorative brass inlay patch box and a very slender exceptionally long octagonal barrel.
```

## 図版17

`pavise`、`persian-sipar`、`zulu-shield`、`asmat-shield`、`menpo`、`suji-kabuto`、`sallet`、`gauntlet`

```text
Historical objects from museum collections, one per cell. Top four are front views of shields. Bottom four are individual pieces of armor displayed empty, no people or stands. Each whole artifact must have blank breathing space around it and be exactly centered.
Row 1 left: Late medieval Bohemian wooden pavise shield, tall rectangular with rounded upper edges and vertical ridge, aged leather and painted gesso, faded ochre heraldic lion on russet red ground with small corner quatrefoils.
Row 1 right: round Persian sipar shield, dark steel, four small central brass bosses, fine gold floral decoration, eight oval ornamental cartouches around rim, no text.
Row 2 left: tall oval slightly pointed Zulu cowhide shield, ivory with brown-black patches, two central rows of leather lacing along the wooden spine and a small dark tuft on the tip.
Row 2 right: wooden Asmat tall narrow shield of West Papua, carved swirling symmetrical geometric motifs in red ochre, charcoal and chalk white, small plant fiber tassels along the edges.
Row 3 left: Japanese iron menpo half-mask only, dark russet lacquered cheek, chin and nose guard with sculpted grimacing mouth, empty eye area above, small moustache, three-quarter angle.
Row 3 right: Edo era Japanese suji kabuto helmet, bowl of many tight radiating russet ridges, small visor, blue laced tiered neck guard, no horns, no mask.
Row 4 left: German steel sallet around 1500 in profile, swept back neck tail, narrow eye slit, visor perforations in an X, smooth brushed silver.
Row 4 right: late fourteenth century German hourglass steel gauntlet, single right glove with flared bell cuff, articulated knuckle ridges and steel fingers, evocative of medieval Tannenberg castle, aged grey iron finish, viewed from the back of the hand, fingers pointing left.
```

## 図版18

`sasumata`、`sodegarami`、`tsukubo`、`reinforcing-breastplate`、`sonic-gs120`、`asmix-ge073p`、`debika-703546`、`debika-103105`

```text
Collection of Japanese historical police equipment, antique armor and small contemporary public safety accessories. Eight complete miniatures, each object isolated on its own, with generous blank space on all sides. The three long wooden poles each run diagonally from bottom left to top right within their own cell and are shown in their entirety. No written symbols, no people.
Row 1 left: an Edo period sasumata. Long brown wooden pole ending in a large single plain U-shaped aged dark iron fork.
Row 1 right: an Edo period sodegarami. Long brown wooden pole with a cluster of small opposed black iron hooks near the tip, a museum artifact.
Row 2 left: an Edo period tsukubo. Long natural wood staff capped by a narrow, clearly T-shaped crossbar in dark iron with a comb-like edge.
Row 2 right: a single Italian heavy cavalry steel reinforcing breastplate from the 1620s, rounded and tapered at waist, elegant subtle silver line inlay, displayed empty with no other armor, three-quarter angle.
Row 3 left: modern Japanese keychain personal alarm in pastel violet ABS, round domed plastic body with a big lilac pull ring below and a small silver clip on top.
Row 3 right: modern Japanese pink heart-shaped glossy faceted personal alarm charm, a short silver ball chain, no decoration or writing.
Row 4 left: Japanese compact cobalt blue sports personal alarm, vertical rounded rectangular case with navy vents, short metal hook on top, dark looped pull strap below.
Row 4 right: a modern white slim emergency whistle, long flat rectangular with a little rectangular air vent near the tip, attached by a short cord to a round black retractable reel and a black clip. Slightly diagonal, single connected accessory.
```

## 図版19

`mya-qt-263`、`shishabucks-cloud-micro`、`mya-royal-blue-4020`、`wookah-xxl`、`huqqa-bidri-roses`、`qalian-kirman`、`huqqa-cobalt-poppies`、`huqqa-silver-beads`

```text
An adult ethnographic museum reference sheet of eight DIFFERENT water pipe exhibits. Absolutely no text, labels, people, flames, contents, charcoal or smoke. Carefully keep each artifact within its assigned cell, leaving negative space all around, full object. First and second rows show four complete standing shisha pipes with elegant single hose coiled loosely close around foot to the right, shown fully. Last two rows show ONLY historic antique water vessels (bases), each isolated alone with NO pipes, NO stems and NO hoses attached. Differ sharply in material and silhouette. Use the full height available for each exhibit, clear space between rows.
Row 1 left: Short compact vintage-style hookah, a very squat chunky amber fluted pressed-glass globular reservoir with a flat bottom, black gasket, short turned silver chromed brass column and circular tray with a tiny unlit clay head. Single slender curled dark brown leather hose.
Row 1 right: Very modern portable square hookah. A transparent clear acrylic CUBE tank with rounded corners, short internal down tube visible inside, dark metallic teal anodized aluminum flat square lid and just a very short central metal bowl mount on top. No column. One black hose and slim metal mouthpiece resting beside cube.
Row 2 left: Tall ornamental slender blue Bohemian cut glass shisha with a blue and crystal flared footed water bottle, multiple delicately cut matching blue glass segments along slender vertical stem and matching blue tray, white geometric flower facets, single matching blue hose curled on ground.
Row 2 right: An extra large monumental wooden modern standing hookah with a very thick elongated turned walnut column in a smooth tapered spindle shape on a substantial clear cut-glass broad vase, steel collar, wide flat metal disc tray and very small top. A long dark hose forming two neat loops to the side with a very long wooden mouthpiece.
Row 3 left: ONLY a historic 1650s Indian Bidri vessel. Squat bulbous ball-shaped body and short flared neck with ridge. Matte charcoal-black metal, opulent silver-inlaid flowering rose bushes with brass centers on the round belly. Delicate small silver flowers on neck and thin gold bands. No hose, no stem.
Row 3 right: ONLY a 17th-century Iranian stonepaste water pipe vase, rounded pearlike ceramic body and short narrow neck. Intricate white serrated curved saz leaves and lotus leaves carved into a turquoise blue glaze, aged copper protective bands on neck and base. No hose, no stem.
Row 4 left: ONLY a translucent deep cobalt blue glass Mughal water vessel, spherical blown-glass body and short, flared neck. A gilded poppy plant with serrated leaves and three large round gold blooms on front, bands of tiny gold blossoms around shoulder, foot and wide rim. No hose, no stem.
Row 4 right: ONLY a bell-shaped Indian transparent glass hookah reservoir. A very wide flat bottom, tapering bell body, slender straight neck with a projecting glass collar and flared lip. Dense glittering silver bead appliques in tiny textile-like lattice patterns with scarlet and emerald colored glass dots on the bell and neck, leave a clear space at lower neck. No hose, no stem.
```

## 図版20

フレーバーの図には、メーカーの香味説明をもとにした独自のラベルを描きました。市販品の包装や原材料を確認するための図ではありません。

`al-fakher-blueberry-mint`、`al-fakher-lemon-mint`、`al-fakher-grape`、`al-fakher-vanilla`、`fumari-mandarin-zest`、`fumari-white-peach`、`fumari-spiced-chai`、`fumari-mint-chocolate-chill`

```text
Eight anonymous closed containers from an adult museum's shisha flavor reference file. Purpose is documentary identification by motif, not consumer marketing. Each label carries a DIFFERENT original finely engraved botanical or ingredient motif indicating the aromatic notes, printed directly ON the package front with fine border rules. No added objects whatsoever, no food beside or outside the container. Absolutely NO lettering, no logos, no mascots, no advertising or promotional symbols. Shaded, realistic archival illustrations. Rows one and two contain squat cylindrical black tins with matte dark labels and well-defined lid edges; rows three and four contain rectangular standing zip pouches in graphite with a restrained colored label. All eight objects centered and upright, slight natural three-quarter top view; realistic subtle reflections. Keep all complete with clear horizontal gaps between rows.
Row 1 left: One wide short cylindrical matte black tin, black lid, dark indigo border. Botanical vignette of small dusky blue blueberries with star-shaped calyx details and two large crinkled green mint leaves, on front of tin.
Row 1 right: One squat matte black round jar with a dark screw lid and ochre-yellow border lines. Front vignette is an unmistakable bright ochre-yellow whole lemon, half a lemon in cross section and a sprig of green mint.
Row 2 left: A single short round matte black canister with shallow ridges on the lid, olive border. Detailed bunch of pale GREEN grapes with one large serrated grapevine leaf and a curling tendril printed on front.
Row 2 right: One black round lidded tobacco tin with a fine cream-gold border on its label. A cream white vanilla orchid flower above three elongated dark brown slender vanilla pods, on front of tin.
Row 3 left: Rectangular standing flexible dark charcoal resealable pouch with crimped zip top, subtle foil crinkles and an ochre botanical label panel bearing an engraved mandarin orange with a long curl of spiral orange peel.
Row 3 right: Rectangular standing charcoal foil pouch with zip seal, side gussets. Muted dusty rose and ivory front panel printed with a single pale pink white peach next to a cut half showing pale white flesh and brown pit.
Row 4 left: Standing charcoal zip pouch, a slightly creased foil packet. Cinnamon-brown panel with a printed still-life vignette of cinnamon bark scrolls, star anise, green cardamom pods and nutmeg. No fruit.
Row 4 right: Standing charcoal zip pouch with teal front panel, detailed printed illustration ON label of three segmented dark chocolate squares and fresh pointed veined mint leaves.
```

## 図版21

`vaporesso-xros-cube`、`uwell-caliburn-az3`、`voopoo-argus-p1`、`voopoo-doric-galaxy`、`innokin-klypse`、`joyetech-teros-one`、`smok-novo-2`、`aspire-veynom-ex`

```text
Eight individually identifiable non-operating electronic cigarette specimens for a neutral industrial design catalog for adults only. No glamour or product promotion. No packaging, NO liquids, no action, NO vapor. Each in a three-quarter side view, isolated in the middle of a cell. No text, no branding, no digits, no logos, displays are dark and inactive. Pod devices do NOT have long glass tank attachments. Render real-world materials and scale. Vary silhouettes and angles distinctly: slim subjects lie at a rising diagonal from lower left to upper right, always including their full mouthpiece and bottom end. Compact objects upright. Do not crop anything, leave plenty of empty margin between rows.
Row 1 left: Compact pod with rectangular cross-section, short upright rounded square prism, about 2.6 times as tall as wide. Satin dark forest green upper half, translucent smokey lower half showcasing a small inner housing, very short flattened black duckbill mouthpiece at top. No buttons.
Row 1 right: A chunky short aluminum micro pod with a rounded square cross section, about 2.9 times as tall as wide; warm brushed champagne metal body with a slim vertical dark pod-level inset below black duckbill, tiny lanyard loop near top corner, a tiny indicator along bottom. Three-quarter angle slightly tilted left.
Row 2 left: Mechanical design. Very compact, flat, nearly square rounded device, standing upright, small black mouth tip placed off-center at top left. Left half brushed olive zinc alloy and right half transparent smoke-gray window revealing a detailed internal electronic circuit board, a little loop on top right. Width about 75% of height.
Row 2 right: A set of two matching parts, side by side. One elegant long thin silver tubular vaporizer pen with tiny dark round tip, leaning diagonally beside a flat elongated rounded silver and slate blue power bank with a long open magnetic groove in the side, three subtle indicator dots. Same length. Both fully visible.
Row 3 left: A simple slim blue-grey satin aluminum capsule-shaped pod device about three times as long as wide lying diagonally, rounded at ends, dark flattened pod tip exposed at upper right, alongside a small removable matching hollow magnetic dust cap. Restrained and featureless body.
Row 3 right: A slim short flat rectangular pod device with polished black metal edges and glossy wine-red marbled GLASS face panel, round small button beneath a short transparent dark flattened black tip. Leaning on a diagonal to the left.
Row 4 left: Very slim curved pod, long shape, width to height 1:3.6; rounded chrome outline frames a mottled muted blue and black cobra-scale pattern on the face, with a gently curved wide black duckbill mouthpiece. Small pinhole light on front. No buttons. Lying diagonally.
Row 4 right: An upright broad, robust rounded pod mod with a dark brown leather-grained grip, sharp reflective metal framing and black front with circular button over a small dark rectangular inactive display. A short, smoky transparent round pod with short black cylinder mouth tip is attached at top. Substantial body tapering at shoulder.
```

## 図版22

`joyetech-eroll-mac`、`innokin-endura-t18`、`joyetech-egrip-oled`、`joyetech-evic-vt`、`eleaf-istick-pico`、`geekvape-aegis-legend-2`、`innokin-coolfire-z80`、`smok-guardian-pipe-iii`

```text
An adult cultural archive of eight different historic powered-off electronic cigarette hardware designs. Displayed neutrally as industrial design artifacts. No promotion, absolutely no writing, brand names, logos, numbers, accessories, packaging, liquids or vapor. No reflections on floor. Every item complete and fully within its nearly horizontal individual cell, with enough room above and below. Choose orientations to show silhouette and details. ALL displays are OFF, glossy black. For devices with tanks keep realistic proportions and clear separation of atomizer, metal collar and opaque body.
Row 1 left: Early cigarette-size electronic pen and flat matching charging case. An extremely skinny pencil-thin silver 10 to 1 cylinder with narrow transparent cartridge ending in a slim dark tapered filter tip, laid on a diagonal over its own flat closed silver rounded rectangular pocket case, like a slim metal card holder. Both shown whole.
Row 1 right: Long simple cylindrical metallic dark teal pen-style electronic device lying diagonally rising from lower left to upper right. Same diameter all along. A small ROUND button with a silver rim, a matching teal steel tank with stacked horizontal elongated rounded rectangular slots showing glass inside and a short narrow black mouthpiece.
Row 2 left: Early all-in-one small box design, upright satin mahogany woodgrain rectangular casing, rounded corners, chrome top, a very short plain narrow tubular silver mouthpiece directly from one corner. Slim glass juice level slit on broad side. On front narrow side a knurled round silver dial with button center and tiny dark screen below. No protruding tank.
Row 2 right: Box mod only, broad upright rounded rectangular body in vintage mustard racing yellow with two vertical black racing stripes, top silver control switch and round metal connector. Gloss black narrow face with small round button above dark tall window. No protruding tank, no mouthpiece.
Row 3 left: Compact upright silver mini box mod with curved sides. Atop a low satin silver rounded cuboid body sits a distinctive raised coin-shaped knurled silver battery cap NEXT TO a slightly taller chrome and clear glass tank with short black tip, side by side. Small black display and tiny oblong button on the narrow front face.
Row 3 right: Rugged large upright box mod with a glass cylinder tank on top. Angular dark charcoal metal exoskeleton, brushed dark bronze angular frame trim and stitched brown leather cushioned back grip, black front screen, trapezoid switch. Tank has a bulging clear glass body between dark metal rings, stubby wide black tip. Three-quarter view.
Row 4 left: Refined curved ivory and light grey metal single battery box with rounded chalk-white suede inset on one side. Thin black control panel on other front side with silver rimmed circular button, black screen, and small buttons below. Chrome Zenith II tank on top with metal protection wrapping the glass, a small black tapered mouthpiece. Offset to one side, upright.
Row 4 right: Unusual black glossy electric PIPE mod, in horizontal side profile. Resembles a classic short tobacco pipe but with a large rounded bulbous futuristic piano-black bowl on left with circular flat electronic display on top, silver seam. A SHORT silver and glass cylindrical vape tank extends sideways at a rising diagonal from the stem to the right ending in a black mouth tip. One single assembled object.
```

### 図版22の修正

左上の`joyetech-eroll-mac`は、本体のボタンを取り除いた修正版を使いました。ほかの7点は修正前の図版から切り出しました。

```text
Edit the given illustrated museum plate with one precise correction to the TOP LEFT cell only. This early eRoll MAC specimen is completely BUTTONLESS. Remove the single small circular metallic pushbutton halfway down the silver pen lying diagonally across its charging case. The silver cylinder there must be perfectly smooth, uninterrupted, simple, and free of any switch, dot, circle or marking. Preserve the slim clear cartridge near its black tip, the case beneath and the original positioning, angle, style, shadow, paper grain and ivory background exactly. Do not add or change any other objects, do not change grid layout, no captions, no graphics. Preserve the other seven cells.
```

## 作中モデルの拳銃8点

`samurai-edge-jill`、`sg-09-r`、`sentinel-nine`、`lightning-hawk`、`matilda`、`ashford-gold-luger`、`sls-60`、`requiem`

握りの意匠、金属の色、銃身の長さなどを個別に描いたSVGイラストです。ゲーム画面や公式の画像素材は使っていません。図版23の余白から作った紙地と重ね、WebPに変換しました。

## 図版23

`mauser-kar98k`、`remington-m24`、`steyr-aug`、`fn-scar-l`、`hk-g36c`、`famas-f1`、`accuracy-international-awm`、`simonov-sks`

```text
One illustrated catalogue plate of small, inactive historical museum objects; eight independent silhouette studies differentiated by their era, materials and colors. Left-facing broad side views of historic rifle types for a nontechnical art reference, no ammunition, no people, no equipment, no markings, no text, no diagrams, no scene or environment. Full uncropped view of each separate object, angled slightly upward toward the right. Keep the two columns and four rows perfectly aligned with no edges touching. In row-major order:
Row 1 left: Mauser Kar98k, 1930s, warm dark walnut stock, metal butt plate, dark grey metal bands, plain iron sights.
Row 1 right: Remington M24, black cylindrical telescope sight, dark green speckled solid stock with narrow front, slim long dark barrel, no bipod.
Row 2 left: Steyr AUG, late 1970s olive green asymmetric molded bullpup body, distinct large oval hand opening, short integral carrying handle optic, dark barrel to left.
Row 2 right: FN SCAR-L, blocky sand tan body, matching wide stock, dark rectangular magazine, restrained flat ochre and charcoal hues.
Row 3 left: German G36C with distinctive long low bridge on top, compact black polymer body and open triangular skeleton stock.
Row 3 right: French FAMAS F1, iconic very long high rectangular top carrying handle, vertical straight magazine at rear, matte dark charcoal bullpup silhouette, plain stock and thin forward barrel.
Row 4 left: Accuracy International AWM, emerald olive stock with a large sculpted thumbhole, black metal barrel, long scope with front bell and dark butt pad.
Row 4 right: midcentury Soviet SKS carbine, glossy warm orange birch wood stock, dark metal upper handguard, short internal magazine housing below, no bayonet extended.
```

## 図版24

`iqos-24-plus`、`iqos-3`、`iqos-3-multi`、`iqos-3-duo`、`iqos-iluma-prime`、`iqos-iluma`、`iqos-iluma-one`、`iqos-iluma-i-one`

```text
Neutral historical specimens of heated tobacco electronics, 2017–24. NEVER include tobacco sticks, cigarettes, cartridges, exposed blades, vapour or any packaging. No words or logos. Chargers look like rounded pocket electronics; holders are smooth short pen-width cylinders with flush caps and flat empty tops. Each pair must stay neatly together inside its own cell with negative space around it. Do not add stray objects.
Row 1 left: Two items together, standing upright. One matte ivory early IQOS 2.4 Plus pocket charger shaped like a simple vertical white rounded brick, height twice its width. Horizontal top lid seam across the upper fifth, tiny white side controls and indicator lights. One shorter slender white holder with a gold band standing next to it.
Row 1 right: Two items. Upright midnight navy blue IQOS 3 elongated pocket charger, pill-shaped highly rounded ends with a long inset narrow silver-blue door running up its curved side, almost featureless matte navy front. One smooth shorter navy cylinder with slim metallic cap ring lying on the ground in front, diagonally.
Row 2 left: One slim dark gunmetal IQOS 3 MULTI, single tall narrow flattened oval column, length about 4.5 times its width, lying on diagonal from lower left to upper right. Smooth metal casing, flush rotating top cap, narrow pill-shaped button near the top and tiny indicator dots near foot. No separate pen.
Row 2 right: Two items, copper colored IQOS 3 Duo set. Rounded elongated pocket charger with curved copper ridge side door and a tiny pair of status dots near top and small dots near base. Matching thin copper pen holder half the width, shorter, two tiny lights. Pair lying together in parallel at a slight diagonal.
Row 3 left: Two items, upright: jade green squared rectangular aluminum pocket charger with rounded corners, flat top, two thirds of the face covered by a deep green woven wrap cover with a vertical curved edge like an IQOS Iluma Prime, and a matching shorter jade cylinder holder with fine gold rim beside it.
Row 3 right: Two items: a muted carmine sunset-red ILUMA pocket charger with smooth rounded ends, long gently curved lighter red metallic side door panel and tiny LED indicators. One matching slim warm red holder with silver band at top. Both standing slightly apart.
Row 4 left: One elongated moss green IQOS ILUMA ONE device lying flat, angled lower left to upper right. Slim rounded rectangle with a flush sliding lid, upper two thirds anodized olive, lower third dark forest green rubber, a tiny oblong switch and four short vertical indicator marks aligned above it. No separate pen.
Row 4 right: One long ultra-slim standing blue-violet IQOS ILUMA i ONE device, height four times its width, rounded flat column with closed top slider and a sliver of shiny violet rim. Two-tone, smooth metallic lavender upper body and dark violet tactile lower grip with a tiny oblong button and four narrow LEDs on the center line. No screen. No separate pen.
```

## 図版25

`ploom-tech-plus`、`ploom-s`、`ploom-tech-plus-with`、`with-2`、`ploom-x-advanced`、`ploom-aura`、`glo-hyper-x2`、`glo-hyper-air`

```text
Individual heated tobacco devices as neutral industrial-design specimens for adults, from 2019–2025. One isolated electronic device per cell. No logos, writing, visible screens with text, packaging, tobacco sticks, smoke, or extras. Devices are not operating. Clear changes in silhouette from cell to cell. No cigarette sticking out of any of them.
Row 1 left: A single very long slender matte black pen-shaped Ploom TECH+ cylinder resting diagonally from bottom left to upper right. Black tube, a single small round button, a short dark translucent cartridge window section close to the black flat cylindrical tip and subtle silver seam ring. Length 10 times diameter.
Row 1 right: One Ploom S device upright, wide and short, plump and pebble-shaped, like a rounded computer mouse stood on its flat bottom. Soft terracotta clay red shell and taupe curved side panel, dark small slider and button on shallow sloping top, no protrusion, front blank.
Row 2 left: One compact matte-black Ploom TECH+ with device, standing. Narrow flat rounded box body with subtly vertical ribbing along narrow side, height about 1.65 times width. Small round button and small dark screen ON TOP. A very short cylindrical black mouth tip comes out of one corner of the roof. Front plain.
Row 2 right: One compact ivory white with 2 device standing, a squat flat round-corner rectangular body with very fine soft chevron texture on face. Offset short narrow dark grey stub of a cylindrical mouthpiece on top left, a tiny horizontal black display and a button visible on the top surface, darker silver trim, no other accessories.
Row 3 left: One silver Ploom X ADVANCED, standing. A softly sculpted compact silver pebble, height twice its width with curved shoulders. Champagne silver side strip, integrated reflective pale silver front panel with an extremely fine vertical status line. Closed flat dark sliding cover recessed on top. No protrusion and no buttons.
Row 3 right: One standing Ploom AURA tall slender satin rose-gold device with soft elliptical cross-section, curved edges, height roughly 4 times its width. Closed flush top slider, smoky metallic rose front panel with a fine vertical line near the upper center and softly curved side seam. No buttons on front, no protrusion.
Row 4 left: One upright glo hyper X2 handheld device. Broad orange metal slab with rounded edges, black rounded spine along one side. Black circular iris shutter lying flush on the top. Large outlined round dark LED ring high up on the front face, tiny separate controls on narrow edge. Height about twice width.
Row 4 right: One ultra-thin broad flat glo hyper air device standing at a slight angle to show the thin edge, sky blue brushed aluminum, slim rounded oblong rectangle about twice as tall as wide. Contrasting dark blue narrow outer edge and roof with a flush sliding shutter, slim LED dash on side, plain smooth blue front.
```

### 図版25の修正

`ploom-tech-plus-with`は、ボタンの位置を上面に修正した図から切り出しました。ほかの7点は修正前の図版を使用しています。

```text
Correct one misplaced button on this exact illustrated encyclopedia plate. Only change the black handheld electronic object in ROW TWO, LEFT cell just below the long black pen. REMOVE the round button from its large vertical FRONT face. This front surface must be completely plain smooth matte black with no circle, label, control or dot. The tiny button belongs on the horizontal TOP surface next to the small top screen, just like on the adjacent white device. Preserve the short stub in black, top display, vertical side ribbing and silhouette. Preserve original position, scale, perspective, paper texture and colors. Keep all other seven cells unchanged. No captions or borders.
```

## 加熱式タバコの個別図

図版24の`iqos-3-duo`は、ホルダーの表示灯の数が資料と一致しなかったため、消灯した状態で描き直しました。`glo-hilo-plus`は本体と充電ケースを並べて描きました。

### `iqos-3-duo`

```text
Use case: scientific-educational
Asset type: ONE isolated individual specimen on a single wide LANDSCAPE 16:9 ivory watercolor paper background. Center the specimen at the center of the canvas with generous plain margins. No border, captions, logos, text or signature. Include a subtle short grey umber contact shadow immediately underneath.
Style: exceptionally detailed vintage Japanese illustrated encyclopedia plates, precise fine sepia ink outlines, controlled cross hatching, naturalistic colored gouache and transparent watercolor washes, crisp edges, tactile paper grain, directional overhead left light, convincing volume, accurate materials, high legibility at small sizes. Objective, restrained and informational. No advertising, no people, no flame, no smoke, no scenery or decorative extras. All shapes and designs are original illustrative interpretations, no copying commercial logos.
Draw ONLY a copper IQOS 3 DUO charging case and its slender cylindrical holder. No other objects. The case on the left is a matte warm copper vertical pill shaped pocket electronic case, with rounded ends and a slightly brighter copper inset side door along its right edge, clean smooth surface. Parallel to it on the right is a slim copper closed cylinder 80% the length of the case and 1/3 its width with a thin silver seam around one end, and one small oblong flush copper-colored button. Both lying on the paper at the same angle from lower left to upper right. Entire specimen centered horizontally and vertically, filling 78% of image HEIGHT, completely visible. Show them switched off, completely unlit, smooth unmarked copper body. NO white dots whatsoever, NO tiny shiny reflections, NO lights, NO visible LEDs, NO lettering, NO brand marks, no tobacco sticks, no packaging, no extras. Museum reference only.
```

### `glo-hilo-plus`

```text
Use case: scientific-educational
Asset type: ONE isolated individual specimen on a single wide LANDSCAPE 16:9 ivory watercolor paper background. Center the specimen at the center of the canvas with generous plain margins. No border, captions, logos, text or signature. Include a subtle short grey umber contact shadow immediately underneath.
Style: exceptionally detailed vintage Japanese illustrated encyclopedia plates, precise fine sepia ink outlines, controlled cross hatching, naturalistic colored gouache and transparent watercolor washes, crisp edges, tactile paper grain, directional overhead left light, convincing volume, accurate materials, high legibility at small sizes. Objective, restrained and informational. No advertising, no people, no flame, no smoke, no scenery or decorative extras. All shapes and designs are original illustrative interpretations, no copying commercial logos.
One neutral, historically informed illustration of a glo Hilo Plus heated tobacco device with TWO components lying parallel diagonally across the center of the canvas. One elongated sapphire blue charging case with a flat rounded rectangular body, soft-touch royal blue woven textile inset over the broad face, and a longitudinal recessed docking groove along one long edge; beside it a separate slimmer sapphire blue EasySwitch handheld pen with a rounded closed flat end, slender oblong dark glass unlit touchscreen set flush on its side. The pen is almost as long as the case, about half its width. Keep both items inside the central 65% of the frame. No tobacco sticks, no packaging, no third objects, no marks or labels of any kind.
```

## 固定刃ナイフのイラスト8点

`fallkniven-f1`、`morakniv-garberg`、`collins-v44`、`young-survival-knife`、`freedom-7-knife`、`apollo-13-machete`、`re4-combat-knife`、`re4-fighting-knife`

2026年12月30日に、航空・宇宙関連などのサバイバルナイフ6点と、作中モデル2点をSVGで個別に描きました。金属や柄の質感を描き分け、図版26の余白を使った紙地に重ねてWebPに変換しています。ゲームの画像素材は使用していません。

## 図版26

`opinel-no-8`、`swiss-officers-knife`、`higonokami`、`buck-110`、`laguiole`、`puukko`、`kukri`、`ulu`

```text
Museum object studies of craft, utility and pocket knives from several countries, one item ONLY per cell. All are open with tip facing left, in broad side profile and tilted very slightly so the handle extends upward to the right. The last one has a curved edge with handle above it. No hands, no sheaths or boxes, no logos, other tools, accessories, readable writing, background objects or scenes. In row-major order:
Row 1 left: French Opinel-style No 8 outdoor folding pocket knife with pale honey beech cylindrical wood handle widening in a hooked fishtail butt. Shiny wide rotating silver collar and a gently curved silver blade with nail groove.
Row 1 right: 1897 Swiss officer's pocket knife with classic rounded deep crimson fiber scales and four tiny brass rivets, a single narrow open bright metal blade pointing left, a small distinct corkscrew nested along the lower edge of the grip. Absolutely no emblem or writing.
Row 2 left: Japanese Higonokami folding utility knife, slim straight satin blade, tip clipped at a blunt angle, flat very thin folded brass sheet handle, single exposed brass pivot pin, lanyard hole at butt, small curved black metal tab protruding at top near the joint.
Row 2 right: American 1960s style folding hunter pocket knife, gently arched near-black ebony wood handle between TWO chunky polished brass bolsters, THREE small pin heads, bright wide silver concave clip point blade.
Row 3 left: French Laguiole traditional folding knife, especially slender elegant curved yataghan-style narrow steel blade and slim polished blond cow horn handle that curves downward at heel, dotted metal pins, thin brass ends, tiny raised bee ornament above joint.
Row 3 right: Finnish puukko craft knife with a slim short straight steel blade, a long, simple chunky oval curly birch wooden handle, visible curly brown flecks in warm pale wood, tapered towards blade, no crossguard.
Row 4 left: Antique Nepalese kukri, slender broadening grey satin blade which bends very distinctly downward like an elbow, concave cutting edge underneath, hand turned dark brown walnut handle, flared pommel. Show a curved object, not a straight one.
Row 4 right: Alaskan traditional ulu everyday sewing knife, upright in this one cell only, short horizontal curved pale antler handle on TOP in middle of a single polished steel half-moon blade with convex curved edge on bottom. Symmetric shape like an inverted fan. Compact silhouette, centered with ample surrounding blank space.
```

## 図版27

`kiseru-hanami`、`kiseru-natamame`、`kiseru-kodaiji`、`kiseru-meoto`、`kiseru-tsugi`、`kiseru-giyaman`、`kiseru-ajiro`、`kiseru-wakamatsu`

```text
Exactly EIGHT separately illustrated traditional Japanese kiseru smoking pipes from historical collections, all unlit, empty, shown in perspective. Object anatomy matters: each Japanese kiseru has a long thin tube which turns up at the left end into a very tiny flared upward-facing cup for the bowl with visible dark opening. At the right end it tapers toward a slender mouthpiece, a narrow conical tube with a blunt opening. Traditional Japanese, NOT large Western wooden briars or spoons. Overall a continuous, very elongated shape. Place each specimen diagonally rising from left to right to fill its cell, NEVER extending past the centerline or edge. Distinctive material, proportions, silhouette and ornament for every object. No accessories, no text.
Row 1 left: Oversized 17th-century festive hanami kiseru, very long red lacquered straight central shaft, very ornate polished yellow brass ends, larger and taller flared brass bowl on a gracefully curved swan-like neck at left, long shimmering taper at right, flamboyant but restrained period craftsmanship.
Row 1 right: Short, thick, slightly up-curved flat silver kiseru shaped like a broad sword-bean pod, no bamboo, flattened and tapered both ends like a curved silver bean pod with a tiny upward flared bowl built into the thicker left end. Broad brushed silver face has subtle fine-line engraving.
Row 2 left: Distinctive late Edo kiseru with a slender warm pale bamboo center, unusually large ROUND bulbous bronze fittings at BOTH ends, plump and beautifully curved, a particularly tiny upward bowl on the left rounded fitting. The right round fitting narrows down to the tip.
Row 2 right: One special forked Y-shaped Japanese kiseru: ONE upturned small black iron bowl on the left, then the stem branches at center to TWO splayed long narrow metal mouthpiece tubes, one reaching right upward and the second reaching right downward. Engraved linked silver rings on the dark metal surface. Clear forked silhouette. No other parts.
Row 3 left: A silver Japanese kiseru with engraved clouds and a coiled dragon motif on its ends and silver-grey shaft, shown separated at the middle into TWO nearly equal halves resting side by side in parallel, offset. One half has the upward cup at left, the other a tapered mouthpiece at right. The simple center slip joint is visible.
Row 3 right: A single translucent pale aquamarine blown-glass kiseru, entirely glass from the curved-up little bowl to the fine tapered tip. Glassy turquoise outlines, internal reflections, white highlights and transparent core, casting a pale blue shadow, elegant S curve.
Row 4 left: Long Edo silver kiseru, the stem covered in minute two-tone woven bamboo basketweave, dark black lacquer and brown with thin pale gold strands creating clear diagonal chevrons. Both ends smooth bright silver, gracefully rising into an ample flared silver cup on the left.
Row 4 right: Short slender refined Meiji artist's kiseru, warm brown shaft, both end fittings dark charcoal black iron with intricate tiny inlay of GOLD YELLOW adonis flowers and young pine needles, delicate gold bands, subtly flared upward bowl with warm metal rim.
```

## 図版28

`kizami-fukujuso`、`kizami-hakubai`、`kizami-satsuki`、`kizami-ayame`、`kizami-hagi`、`kizami-momiji`、`kizami-nadeshiko`、`kizami-hadano-tengu`

```text
Eight distinctive historical Japanese fine-cut leaf study illustrations for an adult reference archive. In every cell one small, plain, old-fashioned, low rectangular folded washi paper parcel from the Meiji era, broad face up in a three-quarter view with crisp paper envelope folds. Beside each parcel on the right one small neat tuft of hair-thin curling threads of finely shredded dry light-brown tobacco leaf, close enough to form a single compact composition. NO advertising, no cigarettes, no smoking, no people. These are new illustrations inspired by historic textual descriptions of the patterns on paper parcels, never replica labels. Each packet bears one original botanical woodblock illustration drawn on the paper itself only, no characters, no lettering, no seal, no branding. No actual flowers or plants next to the parcels. The flowers are painted ON the wrappers. Use distinctly different designs per row.
Row 1 left: A cream folded washi packet printed with golden yellow Japanese adonis flowers, many petals and feathery green foliage within a double orange line border. A small tawny nest of fine-cut brown leaf to the right.
Row 1 right: An indigo blue washi wrapper with a large pale FULL MOON behind white five-petaled Japanese plum blossoms with gold stamens growing from an angular dark brown twig, ivory edges. Copper-brown fine threads to right.
Row 2 left: A charcoal BLACK paper parcel, a large scarlet-pink satsuki azalea with delicate stamens and glossy deep green oval leaves on a branch in the middle of the black paper. Neat wisp of finely shredded brown leaf to right.
Row 2 right: An ivory folded parcel. A rectangular violet frame encloses two purple Japanese iris flowers with tall upright swordlike green leaves around a white oval containing a delicate tiny RED flower. Shredded brown threads to the right.
Row 3 left: A rich warm ochre-brown paper wrapper with dark brown folds, decorated with arching sprays of tiny magenta Japanese bush clover flowers and BLACK three-lobed oval leaves silhouetted against the brown. No frame on this wrapper. Fine umber leaf threads to right.
Row 3 right: A silver gray washi parcel with a rectangular ink border around a vermilion red maple tree with pointed maple leaves on a black branch reaching over a flowing stream in woodcut style. Loosely coiled golden brown leaf strands to right.
Row 4 left: A light ink GRAY folded paper parcel with an elegant bold dark gray double rectangular ink frame. Inside the frame a spray of small very pale blush pink and ivory fringed five-petalled dianthus blossoms with slender curved leaves, Japanese monochrome ink painting. Brown fine strands on the right.
Row 4 right: A russet brown traditional folded paper packet with a circular cream medallion depicting a traditional Japanese red tengu theatre mask in profile, long nose and dark eyebrows, a simple historic motif. Fine brown threads at the right. No other design or writing.
```

図版28の包装は創作用のイメージです。福寿草、白梅、さつき、あやめ、はぎ、なでしこは[『煙草専売史』第2巻](https://upload.wikimedia.org/wikipedia/commons/2/2c/NDL954642_%E7%85%99%E8%8D%89%E5%B0%82%E5%A3%B2%E5%8F%B2_%E7%AC%AC%EF%BC%92%E5%B7%BB_part4.pdf#page=75)に記された図柄や配色を参考にしました。もみぢと秦野天狗刻烟草は銘柄名から図柄を考えました。

## 個別に作図したゲームのナイフ8点

`re4-kitchen-knife`、`re4-boot-knife`、`re4-primal-knife`、`re4-tactical-knife`、`re4-elite-knife`、`re7-pocket-knife`、`village-karambit`、`requiem-hunting-knife`

『バイオハザード』シリーズの8点は、2026年12月30日に個別に描いたSVGが原図です。刃の輪郭や柄の質感、留め具を描き分け、図版29の余白から取った紙地に重ねました。作中の画像素材は使用していません。

## 図版29

`requiem-makeshift-knife`、`village-dagger-of-deaths-flowers`、`elden-black-knife`、`elden-reduvia`、`botw-eightfold-blade`、`mhw-hunters-knife-iii`、`valorant-blade-storm`、`csgo-butterfly-knife`

```text
Eight unrelated original theatrical prop studies for a museum index of fantasy illustration and costume. They are independent watercolour illustrations, not game assets. A single separate complete horizontal side view centered in each invisible cell, with ample blank space on all sides. All oriented left to right: tip to the left and handle extends to the right, angled a little upward. No replicas of existing game assets, no logos, no text, human figures, hands, extra parts, boxes or sheaths. Detailed naturalistic watercolor drawings with delicate dark sepia linework. Make these silhouettes and color palettes strikingly varied, following the grid exactly:
Row 1 left: modest old rustic craft knife with a short, weathered, irregular dull grey blade with uneven patina and plain dark aged handle wrapped in beige fabric. Simple utilitarian look.
Row 1 right: ornate fairytale dagger, a straight tapering silver blade with soft teal decorative vines, antique gold crossguard of leaves and ivory flower petals, sculpted bronze handle with dark blue-green jewel. Tiny jewel at pommel.
Row 2 left: mythical twisted black dagger. Slender unusually warped asymmetric double wave blade of obsidian charcoal gray with highlights in silver, an organic knot for the guard, dark wood handle with fine copper vines and curling tendrils.
Row 2 right: fantasy ceremonial dagger with a dramatically curved, wavy serrated leaf blade made from solid glossy red garnet crystal, several stepped scalloped edges, antiqued brass handle intertwined like tree roots. Red stone, no liquid, no gore.
Row 3 left: traditional Japanese short straight sword with single-edged satin silver blade, angular blunt transition near the tip, small dark circular guard, dark navy blue cord-wrapped handle with ivory diamonds and red and gold ornament accents.
Row 3 right: exaggerated oversized fantasy adventurer's short sword. Wide tapered iron blade from brushed steel with a single wide dark gray bevel, stepped heavy squared iron guard with brass rivets and short firm cylindrical brown leather grip. Blade twice as wide as handle. No shield.
Row 4 left: single slim magical futuristic floating knife with elegant angular white silver triangular blade, bright cyan blue geometric accent facets, very short dark blue handle and narrow circular turquoise ring at its far right end.
Row 4 right: vintage butterfly folding knife, opened. One gently curved bright satin blade and two long parallel gunmetal folding handle strips side by side with several oval cut-outs and a few warm brown wooden inlays. Two pivots, all parts joined in one object.
```

「死花の短剣」の花飾りや「レドゥビア」の赤い結晶などは、資料を見分けるために加えた創作上の意匠です。「ブレードストーム」は発動時の5本のうち、1本を描いています。

## 図版30

`enfield-p1853`、`snider-enfield`、`spencer-carbine`、`dutch-geweer`、`murata-type-13`、`arisaka-type-99`、`lebel-1886-93`、`mauser-gew98`

```text
Curatorial plate of 8 long historical firearms from museums, for a factual illustrated history of 19th-century modernization and heritage collections. Flat side profile, the narrow metal end on the LEFT, wooden shoulder stock on the RIGHT. Full object must be visible and far from other objects. Each has a distinct silhouette and finish, fine handpainted wood grain, patinated metal. Render all specimens inclined about 12 degrees with the right end higher. Each confined to its own cell. No action, people, labels, detachable accessories or ammunition.
Row 1 left: Victorian Pattern 1853 Enfield rifle musket. Very long and slender, 3 dark barrel bands around honey-brown full-length walnut, warm brass butt plate and trigger guard, small external hammer.
Row 1 right: 1860s Snider-Enfield British service rifle, dark chocolate walnut with iron bands, dark raised breech block, a small external hammer and brass furniture.
Row 2 left: American Civil War Spencer cavalry carbine, short red-brown fore-end and exposed barrel, case-hardened steel receiver, saddle ring and a large long curved lever below the plain dark wood buttstock.
Row 2 right: mid-19th century Dutch army percussion musket with a distinctive bright silver barrel, three broad golden brass fittings on a pale chestnut one-piece stock, antique external hammer.
Row 3 left: Early Japanese Meiji Murata Type 13 rifle, slender golden elm military stock, two narrow black bands, broad exposed central straight silver bolt and a flat angular trigger guard.
Row 3 right: Japanese 1939 Arisaka Type 99 short rifle with dark russet full length stock and black steel, distinctive brown leather carrying sling looping underneath.
Row 4 left: First World War French Lebel Model 1886 M93 rifle, two pieces of rich brown wood separated by distinctive blued steel central receiver, straight silver bolt and a long plain forearm.
Row 4 right: First World War German Gewehr 98 infantry rifle, pale figured walnut stock with a round metal disc inset in the butt, medium steel barrel, bolt and a slightly raised hump sight, all in side view.
```

## 個別に作図した歴史的な銃8点

`martini-henry`、`mosin-1891-30-pu`、`m1-carbine`、`us-m14`、`colt-army-1860`、`nagant-m1895`、`tokarev-tt33`、`walther-p38`

2026年12月30日に、小銃4点と拳銃4点をSVGで個別に描きました。木部の形、金属の仕上げ、握りの模様などを描き分け、図版30の余白から取った紙地に重ねています。各図は型式を示すイメージです。例えばモシン・ナガンの図には照準器を描き、解説には実際の収蔵品で照準器が失われていることを記しました。

## 図版31

`ryo-golden-virginia-yellow`、`ryo-drum-halfzware`、`ryo-amber-leaf`、`ryo-old-holborn`、`ryo-pueblo-natural`、`ryo-pueblo-blue`、`ryo-pueblo-orange`、`ryo-pueblo-pink`

```text
A museum study of different European modern and historical rolling tobacco containers and their leaf texture. A low, wide, soft flexible horizontal rectangular tobacco pouch, in a 3/4 front view with the full front flap, delicate rounded corners, creases and sealed edges visible unless otherwise specified, lying on the surface. In EVERY cell place one small loose tuft of very thin curled strands of finely shredded brown tobacco right beside its own packet on its right. Both must fit with ample margin. Each decorative engraving is printed onto the packaging and very understated. No lettering, writing, labels, logos, numbers, brand marks, smoking devices, flames, smoke, hands or people. No actual fruit or accessories, no elements outside the packet except the cut leaf. No promotional look. Contemporary artistic references for an archive, not copies of real labels.
Row 1 left: A low deep yellow ochre pouch with a close flap and slim dark green stripe, a delicate golden botanical leaf etching on the flap. Pale honey cut leaf.
Row 1 right: Dark indigo blue softly slumped packet with transparent crinkled plastic overwrap, edged in aged silver and a single fine maroon stripe, a tiny antique snare drum engraving. Dark brown shredded strands.
Row 2 left: A compact upright flip-lid box in forest green, pale corner trim and a large solitary amber leaf etching. Fine tawny leaf on the right.
Row 2 right: An old British navy blue folded pouch with burnt orange broad band across the flap, small London street scene engraved in the blue area. Dark shag.
Row 3 left: A light sand buff horizontal pouch with small teal and rust geometric stepped stripes near the base and an engraving of distant flat top mesas. A little soft tobacco to the right.
Row 3 right: A pale powder BLUE squat cylindrical cardboard drum with deep blue press-on lid closed, a fine-line desert mountain drawing in navy blue, small stepped line borders near base. Wisp of golden shredded leaf on right.
Row 4 left: A burnt orange folded tobacco pouch, fine geometric sand and turquoise trim, an understated engraved desert sun radiating above a ridge, tuft of tobacco at right.
Row 4 right: A dusty salmon rose folded pouch with muted deep burgundy top flap, a delicate engraving of desert bluffs and a cactus, buff geometric piping, pale fine cut tobacco at right.
```

## 図版32

`ryo-ark-virginia-gold`、`ryo-ark-turkish-blend`、`ryo-ark-latakia`、`ryo-ark-ice-menthol`、`ryo-amsterdamer-original`、`ryo-django-aromatique`、`ryo-for-people-organic`、`ryo-choice-original`

```text
A museum study of different European modern and historical rolling tobacco containers and their leaf texture. A low, wide, soft flexible horizontal rectangular tobacco pouch, in a 3/4 front view with the full front flap, delicate rounded corners, creases and sealed edges visible unless otherwise specified, lying on the surface. In EVERY cell place one small loose tuft of very thin curled strands of finely shredded brown tobacco right beside its own packet on its right. Both must fit with ample margin. Each decorative engraving is printed onto the packaging and very understated. No lettering, writing, labels, logos, numbers, brand marks, smoking devices, flames, smoke, hands or people. No actual fruit or accessories, no elements outside the packet except the cut leaf. No promotional look. Contemporary artistic references for an archive, not copies of real labels.
Row 1 left: Ochre gold foil pouch, a sepia engraving of a triple masted sailing ship on the sea framed by two slim dark brown horizontal rules, fine golden strands.
Row 1 right: Aged copper and deep crimson packet with an ornamental cream border on its flap and a black engraving of lateen-sail boats and distant domes, mid-brown shag.
Row 2 left: Smoky black and gunmetal grey tobacco pouch with a weathered engraving of an old ship's anchor and coil of rope on the flap, narrow brass edging. Dark brown leaf.
Row 2 right: An ice-blue metallic silver pouch with dark turquoise compass rose map print and wave border. A small tuft of fine brown shag.
Row 3 left: Royal blue aged paper pouch with an ivory flap, a soft blue period engraving of Amsterdam gabled canal houses reflected in water, golden brown tobacco.
Row 3 right: Wide reddish umber and parchment packet with a rich dark maroon engraved old-fashioned six string guitar on the flap, fine black string lines, brown tobacco.
Row 4 left: Moss green kraft paper pouch with a simple botanical sketch of a leafy green tobacco plant on a vertical off-white paper band. Short wisps of golden brown shag.
Row 4 right: Warm cream packet with a small engraved caramel-brown rectangle depicting a vanilla flower with dark vanilla pods, a tan corner stripe. Fine warm brown tobacco.
```

## 図版33

`ryo-choice-cherry`、`ryo-choice-cafe`、`ryo-choice-apple`、`ryo-choice-cool-mint`

```text
Use case: scientific-educational
Asset type: a single 2-column × 2-row atlas of 4 object illustrations for an adult cultural history museum index.
Create a high resolution LANDSCAPE sheet, 3:2 aspect ratio. Exact rectilinear grid, TWO columns, TWO rows, equal landscape cells. Every subject completely isolated at the center of its own cell, with generous breathing room on all sides for slicing. No overlaps. Centers at 25% and 75% of image width, 25%, 75% of height. No visible dividers or frames, no caption, no numbers, no writing outside objects, no signature. Single uninterrupted pale warm ivory watercolor paper ground all across the sheet. No horizon. Each depicted specimen occupies about 76% of its cell height or 74% of cell width, whichever fits, shown in full. Include a subtle short grey umber contact shadow immediately underneath.
Style: exceptionally detailed vintage Japanese illustrated encyclopedia plates, precise fine sepia ink outlines, controlled cross hatching, naturalistic colored gouache and transparent watercolor washes, crisp edges, tactile paper grain, directional overhead left light, convincing volume, accurate materials, high legibility at small sizes. Objective, restrained and informational. No advertising, no people, no flame, no smoke, no scenery or decorative extras. All shapes and designs are original illustrative interpretations, no copying commercial logos.
A museum study of different European modern and historical rolling tobacco containers and their leaf texture. A low, wide, soft flexible horizontal rectangular tobacco pouch, in a 3/4 front view with the full front flap, delicate rounded corners, creases and sealed edges visible unless otherwise specified, lying on the surface. In EVERY cell place one small loose tuft of very thin curled strands of finely shredded brown tobacco right beside its own packet on its right. Both must fit with ample margin. Each decorative engraving is printed onto the packaging and very understated. No lettering, writing, labels, logos, numbers, brand marks, smoking devices, flames, smoke, hands or people. No actual fruit or accessories, no elements outside the packet except the cut leaf. No promotional look. Contemporary artistic references for an archive, not copies of real labels.
Row 1 left: A muted crimson tobacco pouch, pale ochre fold and a tiny black engraving of two cherries on the flap, fine tobacco strands to the right.
Row 1 right: Coffee brown tobacco pouch with an ivory top flap, a small central engraving of an antique coffee grinder and coffee beans, shag at right.
Row 2 left: Olive yellow-green tobacco pouch illustrated with a restrained vintage botanical etching of an apple on a small twig in dark green ink. Fine warm brown shag at right.
Row 2 right: Turquoise and cool grey tobacco packet with an engraving of two mint leaves on its flap in dark teal, silver trim, brown shag on the right.
```

手巻きタバコの図は創作用のイメージです。容器や刻んだ葉の形を見分けられるように、帆船や果物などの図柄を加えました。出典で確認できた包装の特徴は各資料の外観欄に記載しています。

## 図版34

`ross-mk-iii`、`carcano-m1891`、`tokarev-svt40`、`lithgow-l1a1`、`meiji-type-26`、`nambu-type-94`、`steyr-m1912`、`remington-new-army`

```text
Historical collection study plate, eight individual period artifacts for a museum catalogue. Watercolour and fine sepia ink, details of worn metal and wood grain. All are separate standalone full exterior side views, one item per cell. A little inclination, the left end a bit lower, barrels facing left. Keep a generous clear paper margin all around each of the eight objects. Only a short very light brown shadow.
Row 1 left: WW1 Canadian Ross Mark III straight-pull service rifle, full length deep reddish brown wooden stock extending almost to front, angular metal receiver, small protrusion underneath, slim brown leather sling hanging below the wood.
Row 1 right: Italian WW1 Carcano long rifle model 1891 with pale honey brown walnut stock and a distinct small rectangular dark box just in front of the trigger guard, simple long narrow shape with short exposed muzzle.
Row 2 left: Soviet 1943 Tokarev SVT-40 historical example with reddish full-length wooden stock, perforated metal upper handguard and short protruding angled dark metal box under the middle.
Row 2 right: Vietnam era Australian L1A1 SLR variant of FN FAL, wood on the butt, on the separately protruding pistol grip and on the short front handguard. Dark metal receiver and a deep descending box magazine, long narrow exposed barrel.
Row 3 left: 1890s Japanese Meiji Type 26 revolver with dark blued steel and chequered brown wooden handle with rounded edges, little metal ring on handle base. Right profile of the complete handgun with no extras.
Row 3 right: WW2 Japanese Nambu Type 94 pistol, dark charcoal metal, compact rounded short exposed muzzle, large bulged rear of the frame, a very distinctive small black checkered handle.
Row 4 left: WW1 Austrian Steyr Hahn M1912 service pistol, a long slender blued steel upper part, visible hammer, angled checkered walnut grip panels, old patina.
Row 4 right: US civil war Remington New Model Army 1863 percussion revolver, long octagonal blued grey barrel, cylinder enclosed by a continuous steel top strap, high curved hammer, brass trigger guard and warm reddish-brown flared walnut grip. No accessories. Each illustration depicts a single historic museum object.
```

## 個別に作図した古式銃4点と小銃4点

`rajput-toradar`、`saxon-wheellock`、`british-blunderbuss`、`terry-carbine`、`dreyse-m1841`、`chassepot-m1866`、`sharps-m1859`、`henry-m1860`

2026年12月30日に、古式銃4点と小銃4点をSVGで個別に描きました。ザクセン選帝侯の護衛用拳銃は球形の柄頭、ブランダーバスはラッパ状の銃口、ヘンリー銃は真鍮製の機関部が見分けられるようにしています。図版34の余白から取った紙地に重ねました。図は各型のイメージです。特定の収蔵品の刻印や装飾を正確に再現したものではありません。

## 図版35

`snuff-gletscherprise`、`snuff-gawith-original`、`snuff-loewenprise`、`snuff-ozona-president`、`snuff-schmalzler-d`、`snuff-schmalzler-sf`、`snus-ettan`、`snus-goteborgs-rape`

```text
Museum sheet of historical smokeless tobacco packaging. Each item is UNBRANDED with its own simple decorative engraving, in a three-quarter view angled to show its top face. The first SIX objects have a small separate pinch of brown ground tobacco beside them at lower right, FINELY MILLED POWDER, not threads, and the last TWO are closed round drums only. No lettering, no words, no logos, no characters, no other accessories. Dark spent natural colors. All decorations printed on container only.
Row 1 left: A pocket sized, flat cobalt blue and silver rectangular plastic dispenser tin, smooth rounded corners with a print of white glacier mountain peaks in a broad panorama. Small patch of dark umber powder on right.
Row 1 right: A squat, square flat black snuff box with rounded edges, gold outline and an engraved cluster of tiny gold stars on the lid. Patch of rusty ochre powder to the right.
Row 2 left: A dappled olive green and gold rectangular box with an old heraldic lion rampant in a cream oval on the face, a narrow slider visible in a corner. A little warm brown powder.
Row 2 right: An elegant thin circular silver case with a dark petrol blue top, an intricate gilded ornamental floral crest on the cover, tiny patch of reddish brown powder.
Row 3 left: A horizontal slightly crumpled dark brown kraft paper packet, ochre red folded edges, an old engraving of a Bavarian farmhouse in a valley. A scattering of very dark coarsely ground tobacco on its right.
Row 3 right: An old flat folded off-white paper sachet with a burgundy and yellow overprint, hints of citrus leaves and a lemon in a delicate ink engraving on the label. Pinch of dark crushed tobacco beside it.
Row 4 left: A cylindrical Swedish snus container. Large LOW round mustard-yellow lidded tin with amber enamel side and a sepia etched scene of the historical city of Stockholm across the top. No powder.
Row 4 right: A LOW wide cylindrical royal-blue snus container decorated with gilt lines, on the lid an engraved tall ship viewed from the side on waves. No powder.
```

## 図版36

`snus-general`、`snus-grov`、`chew-levi-garrett`、`chew-taylors-pride`、`chew-mammoth-cave`、`chew-warren-county`、`chew-cannon-ball`、`chew-bloodhound`

```text
Museum sheet of different historic smokeless tobacco shapes, from Swedish snus cans to US loose leaf pouches, twists and pressed plug tobacco. Illustrated as cultural history specimens. Each object in 3/4 view showing depth. Absolutely NO text, numerals, letters, brands or logos. Decorations are understated engravings printed on packaging only. No extra accessories.
Row 1 left: A broad LOW closed flat cylindrical Swedish snus container in matte charcoal and white, wide brushed silver band, a subtle stylized silver laurel wreath drawn on top of the black lid.
Row 1 right: Round low wide cylindrical black snus container with a copper bronze lid embossed with a pine forest landscape, and a few brown paper mini sachets lying on the right, flat tiny sealed rectangles of porous tea bag paper.
Row 2 left: A slim aged yellow ochre and burnt orange paper pouch with crimped edges shown at a slant, delicate vintage engraving of an old mill. A few dark broad flakes of roughly torn tobacco leaves to the right.
Row 2 right: A bright silver foil pouch, with a blue engraved pattern of delicate scrollwork on the face, deep blue edge. A few curled ruddy scraps of cut tobacco leaves beside the packet.
Row 3 left: A SINGLE old fashioned twist tobacco: a thick short rope made of twisted dark tobacco leaves bent into a narrow elongated U, both ends together on the right tied with a small red paper band decorated with a cave entrance. Deep chestnut tightly furled deeply veined leaves. No pouch.
Row 3 right: A single slim, straight long rustic cigar-like rope of twisted golden brown tobacco leaves, spiralling with knobbly uneven pointed ends. A thin printed green and cream paper band with a wheat sheaf binds the middle.
Row 4 left: Old fashioned American plug chewing tobacco, a chunky brick of dark densely pressed tobacco leaves with cut ends, partly wrapped with a deep red vintage paper sleeve marked with an engraved black iron sphere. Rectangular shape with worn corners, visible pressed layers.
Row 4 right: Two small rectangular solid blocks of dark brown compressed tobacco, one propped at an angle across the other. A faded ochre and forest green label with the etching of a small hound dog head on the upper block. Layers of fibrous leaves visible.
```

## 図版37

`snus-zero-spice`、`snus-zero-black-menthol`、`chew-americas-best`、`chew-beech-nut`、`chew-stokers`、`chew-trophy`、`chew-star`、`chew-climax`

```text
An archival illustration of Japanese oral snus, historic American loose leaf and pressed plug chewing tobacco. Unbranded containers in 3/4 view presented as museum specimens. No lettering or numbers whatsoever, no logos. The drawings decorating the packages are flat and printed. No additional objects except as listed.
Row 1 left: A flat round snus tin, short in height, broad lid of metallic copper decorated with an understated etching of a bergamot twig, a slim ivory stripe around the black rim. Two tiny offwhite linen rectangular sachets arranged on the paper beside the tin.
Row 1 right: A short black round snus can with reflective metallic teal top, engraving of mint leaves and two concentric silver lines on the lid. A single tiny white rectangular linen sachet by the right edge.
Row 2 left: A vintage broad white foil pouch with forest green sides and a single wide red stripe across the face, bearing a delicate field landscape etching. A few large pieces of curly brown tobacco leaf lying beside the pouch.
Row 2 right: A vintage foil pouch lying on the paper, warm amber, cream and orange with a drawing of a beech branch in a burgundy oval. Little cluster of roughly torn brown tobacco leaves next to it.
Row 3 left: An oversized wide russet-red and kraft brown folded zip bag with bulging sides, a wide gold horizontal stripe and a small engraved barn. A few chunks of coarse leaf tobacco spilling on the right.
Row 3 right: A low broad navy blue and silver vintage foil pouch with a central print of a brass two-handled trophy cup framed by tiny olive twigs. A little bunch of broad brown tobacco leaf scraps next to it.
Row 4 left: A single dark brown brick-shaped flat slab of densely compressed leaf tobacco with a tiny golden five-point star on its top face, resting against a small worn pinewood shipping crate with a black five-point star insignia. Dark layered fibers in the cut edges.
Row 4 right: A neat stack of three rectangular red-brown compressed chewing tobacco slabs partly bound with a faded blue paper strip printed with an engraving of a mountain summit. Thin dark layers of pressed leaf visible in the edges.
```

嗅ぎタバコと噛みタバコは、粉末や小袋、ばら葉、縄状の葉、固めた葉の違いが分かるように描きました。箱の色や図柄、帯紙は創作用の意匠です。各資料の外観欄には出典で確認した特徴を記載しています。

## 図版38

`mannlicher-m1895`、`berthier-m1892`、`gewehr-43`、`mas-36`、`colt-1903-pocket`、`fn-browning-1900`、`enfield-no2`、`reichsrevolver-m1879`

```text
Curatorial history plate. Exactly 8 separate museum objects from the military collections of the 19th and early 20th century. Each object has its own blank space. Full side view, front end pointing left and stocks to the right, slightly diagonal up on the right about 10 degrees, with light shadows and warm brown wood texture. Rows 1 and 2 show long guns, rows 3 and 4 handguns. Only the following eight, no other objects.
Row 1 left: Austrian Steyr-Mannlicher M1895 long service infantry rifle with very slim pale walnut stock reaching almost to its tip, steel barrel bands, small bolt on right side, dark trapezoidal magazine bulge underneath and an old reddish leather sling.
Row 1 right: short French Berthier Mle 1892 artillery carbine, reddish walnut one-piece stock, dark steel bands and a small rounded bent-down metal bolt. Thin black barrel visible at the front and curved trigger guard underneath, no protruding magazine.
Row 2 left: German Gewehr 43 WWII service rifle, broad dark mid-brown laminated wood, long exposed charcoal barrel with raised front sight, short squared dark metal box magazine protrudes below the centre, no scope.
Row 2 right: French MAS-36, broad dark squared flat-sided steel receiver separating its light reddish wood fore-end from its wooden shoulder stock, strongly FORWARD angled bolt handle on side, hooded front sight.
Row 3 left: Colt Model 1903 Pocket Hammerless pistol, slim clean dark blued steel, black checkered grips with oval silver medallions, long rounded slide without an external hammer, small rounded trigger loop.
Row 3 right: early Belgian FN Browning 1900, old black iron, broad thick front extending beyond a short low frame, distinctive two stacked cylindrical shapes at the front end, strong vertical grooves near rear of slide, large black checkered grips with narrow white border.
Row 4 left: Enfield No 2 Mark I British service revolver of the 1930s, dark grey steel, top-break frame, spurred hammer, ribbed flat-top tapering five inch barrel, dark brown checkered wood grips and a tiny metal lanyard ring underneath.
Row 4 right: German 1879 Reichsrevolver with a long, narrow octagonal to cylindrical barrel ending in a pronounced ring around the muzzle, cylinder with six wide flutes, an exposed hammer, swept reddish walnut grip with a flared steel butt cap and lanyard ring. No extra items or marks.
```

## 個別に作図した古式銃4点と小銃4点（v1.4.24）

`tibetan-matchlock`、`afghan-jezail`、`teschen-tschinke`、`doune-flintlock`、`springfield-m1873`、`krag-m1898`、`arisaka-type-30`、`enfield-p1914`

2026年12月30日に、古式銃4点と小銃4点をSVGで個別に描き、図版38の余白から取った紙地に重ねました。チベットの火縄銃は二本の脚、ドゥーンの拳銃は羊の角のように巻いた握り、三十年式歩兵銃は後部の鉤形の金具が見分けられるように描いています。各図は型式のイメージです。収蔵品ごとの材質や刻印は、図鑑の解説と出典を参照してください。

## 図版39

`lighter-zippo-windproof`、`lighter-zippo-slim`、`lighter-zippo-pipe`、`lighter-ronson-banjo`、`lighter-ronson-standard`、`lighter-ronson-varaflame`、`lighter-dunhill-aquarium`、`lighter-dunhill-rollagas`

```text
A curator's plate of unlit historical cigarette lighters, one per cell, 3/4 isometric object view. All are single, intact objects, not exploded diagrams. Show the intricate metalwork clearly, brushed steel and patina. Each object occupies no more than 70 percent of cell height. No markings, words, letters, logo, flames, sparks, hands or accessories. Objects fully visible at a uniform scale, NEVER overlap cell boundaries.
Row 1 left: An open 1930s pocket petrol lighter, squared off rectangular brushed silver case, flat lid hinged and flipped outward to the LEFT, a tiny wheel on the top left of the body and rows of tiny circular holes in the polished rectangular metal chimney on its right. Plain front, no decoration.
Row 1 right: A very narrow, slender, closed midcentury pocket petrol lighter with rounded corners, a dark burgundy lacquer broad face, fine gold pinstripes along the edges, clear horizontal hinged lid seam across the upper third. Resting at a diagonal.
Row 2 left: An open bronze rectangular pipe smoker's petrol lighter, hinged lid swung to the left, silver chimney with one prominent large round lateral aperture in the middle. A tiny etching of a curved briar pipe on the front brass face.
Row 2 right: A rare Art Deco BANJO petrol lighter, a flat circular silver disc with thick stepped rim, short metal neck extending diagonally upper right at 2 o'clock ending in a ridged thumb lever, raised brass radial guilloche on the round body. Like the outline of a banjo. No musical instrument.
Row 3 left: 1940s squat, rounded rectangular pocket lighter. Classic oval chrome petrol lighter with a ridged horizontal snuffer arm and inset horizontal lever covering the top. Gold metal pinstripes with a small blank rectangle on the face. Round shoulders.
Row 3 right: 1950s streamlined futuristic pocket gas lighter, wide horizontal polished silver chrome body with a tapering silhouette. Sculptural car-like raised swept-back elongated ignition lever on top, smoothly curving ribbed front with dark green enamel inset.
Row 4 left: A midcentury aquarium table lighter. A wide and thick low rectangular block of translucent blue acrylic with a tiny hand-painted underwater scene of a fish and water plants embedded inside, brass foot, polished vintage brass lift arm ignition mechanism on the upper edge.
Row 4 right: A closed slender rectangular gold pocket gas lighter, luxurious gold guilloche finely textured with a vertical knurled roller along the upper right edge just below a straight closed top cap. Lying diagonally on the paper, neat modernist lines.
```

## 図版40

`lighter-zippo-arc`、`lighter-bic-pocket`、`lighter-bic-ez-reach`、`lighter-tokai-chakkaman`、`match-shinsuisha-edazakura`、`match-seisuisha-nejishi`、`match-nittosha-blue`、`match-sunni-ad`

```text
Illustrated study sheet for a cultural museum, four modern unlit lighters in the upper two rows, and four separate Japanese matchboxes in the lower two rows. Realistic form, natural 3/4 view, show entire object. Absolutely no writing, no brands or actual labels, no hands, no flames or sparks. Do not add any accessories. The designs on the four matchbox tops are original tiny two-colour woodcuts inside a simple border. The boxes have dark brown striking strips on the long edge. No letters or numbers anywhere.
Row 1 left: Just the internal rechargeable USB insert unit of a pocket lighter without its outer case. Polished brushed silver flat steel rectangular chassis with a tiny modern black pushbutton, two pairs of small white ceramic posts in a black mounting on top and a silver cam on one side. No flame, arcs, or light.
Row 1 right: Pocket-sized 1970s disposable butane gas lighter lying at a strong diagonal, gently rounded oval cylinder body in golden orange plastic, simple bright chrome shield, gray ridged thumbwheel and a red lever at the top left end.
Row 2 left: Compact modern utility lighter placed diagonally. Wide short blue oval plastic handle at lower right, red push button at the top of the handle, narrow short stainless extension wand only half the length of the handle, pointing up left.
Row 2 right: White and red Japanese kitchen utility gas lighter resting almost horizontally, from left to right a long straight slim silver metal barrel pointing left and large red white gently curved elongated handle with red trigger in a large oval cutout near the barrel. The entire object fits in the panel.
Row 3 left: A small Meiji Japan wooden matchbox, partly slid open to reveal neat beige splints with dark red heads. A fine Japanese print of a twig of pink cherry blossoms on faded cream on the label, crimson border.
Row 3 right: A closed Meiji era gold ochre matchbox, its face depicting a reclining sleeping lion, drawn from the side with mane and paws in dark sepia ink, delicate rust ornamental edging.
Row 4 left: A blue and white matchbox extended half open from its paper sleeve to expose BLUE DYED WOOD MATCHSTICKS WITH PURE WHITE HEADS nested in the tray, navy stylized ocean waves on a white label.
Row 4 right: Thin flat vintage hotel advertising matchbox, in a low broad, three-quarter perspective displaying its very slim thickness. Sea-green ink on ivory, a little engraved print of a traditional Japanese inn on the face, grey brown friction strip along its edge. A single small unlit wooden match with green head next to it.
```

## 図版41

`match-paper-book`、`match-walker-friction`、`match-wax-vestas`、`match-flaming-fusees`、`match-three-stars`、`match-solstickan`、`match-de-zwaluw`、`match-redheads`

```text
Historical matches in a museum curatorial index. All matches intact and unlit. Individual objects in three-quarter view from above. Decorate the containers with original antique engraving illustrations only. No brand names, writing, text or numbers. No hand, flame, smoke, sparks or props. Concentrate on the physical differences of the containers and their contents. All ordinary boxes have a brown abrasive striking strip on one long side.
Row 1 left: A classic small matchbook standing open: single folded muted maroon paper cover flipped up, revealing a comb-like row of 9 FLAT offwhite paper matches still joined along the base and held by a single centered metal staple. Small rounded dark red heads. Correct bookmatch, NO wooden sticks, NO drawer.
Row 1 right: A collection of early English 1820s friction matches, an orderly little bundle of rough flat pale hand cut wooden splints with lumpy dark brown heads, tied around the middle with fine cotton string, lying on a small worn folded sheet of tan sandpaper.
Row 2 left: A delicate vintage rectangular japanned black iron box with gold scroll engraving and hinged lid folded back. A cluster of slim, very short cream wax matches with red heads lie inside the metal tin.
Row 2 right: Antique late Victorian British reddish-brown matchbox slid half out of its sleeve, yellow ochre label with delicate engraving of an ocean liner on its face. Inside, a few very stout cigar fusee matches with bulbous elongated dark tips and short wooden stems.
Row 3 left: Classic European bright saffron and dark navy safety matchbox, a vintage astronomical theme with exactly THREE red stars arranged in a triangle on the golden face, thin navy double-line border. Tray slightly open with rows of pale matches, red heads.
Row 3 right: A Scandinavian matchbox, yellow ochre engraving of a big summer sun with rays above grass on a rich blue label with red edge. Closed rectangular box. Two loose red tipped matches resting in front.
Row 4 left: Early Dutch vintage matchbox with a print of a single graceful dark blue swallow in flight, swallow's forked tail, on a cream label inside a blue and red frame. Short wooden drawer part open with natural wooden splints visible.
Row 4 right: Vintage Australian matchbox, decorative 1940s print of an adult woman with bright auburn curly hair in profile, black and red on ivory, decorative slim double red edges. Drawer half open to the right holding rows of red head matches.
```

ライターは風防、レバー、外装、持ち手の形を描き分けました。マッチは軸の材質や箱の厚み、蓋の構造を比較できます。ラベルの絵と配色は創作用に変えており、ソールスティッカンの図では少年の代わりに太陽を描いています。実物の特徴は各資料の外観欄と出典で確認してください。

## 図版42

`cig-murai-hero`、`cig-yachiyo`、`cig-minori`、`cig-hibiki`、`cig-akatsuki`、`cig-hikari`、`cig-okinawa-violet`、`cig-okinawa-hi-tone`

```text
A curator's inventory of historical unlit cigarette packs from Japan, inspired by period Japanese packaging, decorative motif only: no words, letters, or legible writing. Individual packages in a three-quarter view, lying at an angle so the rectangular front faces the viewer. No cigarettes outside the packages, no props or scenery. Use period appropriate decorative lines, simple decorative motifs, with no legible writing and no brand logos. Center each object within its cell with generous empty space around it.
Row 1 left: An 1890s white Japanese cigarette packet, slim and oblong with delicate blue Victorian decorative engraving around a red and blue heraldic shield motif, thin ornate gold border. A single small illustrated botanical collecting card peeks from underneath.
Row 1 right: 1915 commemorative Japanese cigarette pack: pale cream flat rectangular paper carton with a single very large gold and mauve many-petalled chrysanthemum flower and leaves, fine purple frame, exquisite delicate patterned edges.
Row 2 left: 1930 Japanese paper packet in yellow ochre, scarlet and black with a bold art deco illustration of ripe golden sheaves of rice. Strong geometric design, vintage print texture.
Row 2 right: 1932 tall ivory Japanese cigarette pack with a graphic blue industrial silhouette of a factory skyline along the bottom edge, and narrow dark blue concentric wave circles across the rest of the face, small vermilion circle in the middle.
Row 3 left: Early Showa period classic short Japanese nonfilter plain cigarettes, five sticks half protruding in a neat line from a flat open red paper pack with stylised cream dawn sunbeams rising above an indigo mountain at the lower edge.
Row 3 right: 1936 Japanese orange paper cigarette packet with a golden low sun on the horizon and long narrow nearly horizontal white and yellow clouds, deco style.
Row 4 left: 1950s Okinawan cigarette pack in white and violet-purple with narrow purple vertical stripes and a small violet flower in a central cream circle, blue sealing paper folded over the top.
Row 4 right: Vintage Okinawan paper packet with turquoise blue sea waves and an elegant abstract white bird in flight against dark teal on the lower part together with a small red accent at the top, blue paper seal folded over top edge.
```

## 図版43

`cig-craven-a`、`cig-players-navy-cut`、`cig-capstan`、`cig-benson-special`、`cig-mills-filtertips`、`cig-tenner`、`cig-egyptian-blend`、`cig-gudang-international`

```text
A curator's inventory of historical unlit cigarette packs from several countries. Individual packages in a three-quarter view, lying at an angle so the rectangular front faces the viewer. No cigarettes outside the packages, no props or scenery. Use period appropriate decorative lines, simple decorative motifs, with no legible writing and no brand logos. Center each object within its cell with generous empty space around it.
Row 1 left: A 20-count Australian paper cigarette packet with scarlet red top and bottom and a central black horizontal panel, fine ivory pinstripes, small black cat motif in an ivory oval, thin crinkled clear cellophane.
Row 1 right: A 1930s British off-white vintage cigarette pack, a miniature bearded mariner illustration in an ocean blue lifebuoy on the face. Thin red and navy rules.
Row 2 left: 1910s pale sky blue ten-count flat cardboard packet with a horizontally running navy panel, gold and ivory line work, brass ship capstan emblem, an eight-pointed star visible on the side.
Row 2 right: A tall 1990s king-size 20-count cardboard flip-top cigarette pack in matte antique gold with subtle vertical brushing and a tiny raised dark burgundy crest-like abstract diamond.
Row 3 left: A rectangular paper pack with a white upper half and rich crimson lower half divided by a narrow horizontal gold line, two tiny golden heraldic lions on the cream portion holding a plain oval. Thin cellophane.
Row 3 right: A large size English vintage cigarette carton in dark bottle green with a large geometric ivory frame decorated with stylised art deco sheaves of wheat. Slightly crushed corners.
Row 4 left: Edwardian black card hotel cigarette box, very narrow and thin for five, with a delicate silver engraved architectural border and a silver pyramid illustration, antique 1910s.
Row 4 right: A 1990s Indonesian kretek carton in deep burgundy red with a warm ochre band and a small maritime line engraving of brown warehouses by a river, landscape orientation.
```

## 図版44

`ashtray-walter-fish`、`ashtray-fujita-saiun`、`ashtray-petal-set`、`ashtray-pipe-rest`、`ashtray-silver-matchbox`、`ashtray-swan-set`、`ashtray-copper-turtle`、`ashtray-shell`

```text
Museum inventory of 8 EMPTY ASHTRAYS seen in three-quarter view from slightly above, all clean, no ash or cigarettes, no writing or logos. Clearly show the hollow dish that collects the ash. One specimen per tile. Please leave at least 15 percent blank on every edge in every cell; blank cream paper between adjacent specimens is essential.
Row 1 left: Round turquoise and honey colored pâte de verre bowl, sculptural green glass fish with scales arching up at the far rim among raised waves of glass, Art Nouveau France.
Row 1 right: Japanese art glass ashtray, thick low softly rounded rectangular block with an oval hollow depression. Clouds of translucent violet, ocean blue and teal with delicate suspended foil flecks.
Row 2 left: Italian 1960s brushed brass flower ashtray set: six shallow separate petal-shaped gold metal dishes tightly assembled like petals of a single flat flower, one petal slightly slid outward to show the separation.
Row 2 right: Round bronze metal pipe smoker's ashtray with a small central cork knocker button in the bottom and a tall rounded U-shaped open metal pipe saddle attached at the rear. No pipe.
Row 3 left: Bright polished British silver round low dish ashtray with a vertical narrow hollow rectangular box holder mounted on its rear lip, holding a tan matchbox with a blank vermilion rectangle and a brown side.
Row 3 right: Silver metal swan on a small base with a graceful raised curved neck and two shallow hollow wing trays at its sides. Feather engraving on the outer surface of the wings.
Row 4 left: Japanese antique patinated copper turtle shaped container facing left, engraved domed shell hinged at back and tilted half open exposing an empty copper ashtray inside. Copper turtle head and feet.
Row 4 right: A broad sculptural fluted pink and ivory sea shell, its mother of pearl interior serving as the dish, with a tiny golden cigarette rest clipped on its lip.
```

## 図版45

`ashtray-windmill-wa03`、`ashtray-field-max`、`ashtray-teramoto-st015`、`ashtray-teramoto-k`、`ashtray-jacobsen-cylinda`、`ashtray-dunlop-tyre`、`ashtray-murano-gondola`、`ashtray-ricard`

```text
Museum inventory of 8 EMPTY ASHTRAYS seen in three-quarter view from slightly above, all clean, no ash or cigarettes, no writing or logos. Clearly show the hollow dish that collects the ash. One specimen per tile. Please leave at least 15 percent blank on every edge in every cell; blank cream paper between adjacent specimens is essential.
Row 1 left: Thick silver aluminium pocket ashtray shaped like a squat circular puck. A brushed round top plate has been slid partly to one side to reveal the dark inset cavity. Flat base.
Row 1 right: Pocket ashtray shaped like a small stout military olive cylinder of anodised aluminium, finely grooved grip and a black screw bottom cap, tiny compass dial built into top of slightly offset disc lid.
Row 2 left: Very plain round shallow Japanese stamped silver stainless steel cafe ashtray with slightly flared lip, three notched cigarette rests and fine concentric machining lines. No logo.
Row 2 right: A Japanese outdoor standing ashtray: small red cylindrical metal can with round silver lid and dark circular holes, held aloft in a tall, slim freestanding black tubular steel frame on four splayed feet. Show entire stand with feet.
Row 3 left: Danish minimalist revolving ashtray, two short horizontal axle pegs on a thick cylindrical satin stainless steel cup, a smooth shallow round metal bowl on top swivels downwards, unadorned. 1960s Scandinavian design.
Row 3 right: 1960s round clear pressed glass ashtray nested inside a miniature black rubber tire lying flat with authentic cross-hatched wear tread, no lettering.
Row 4 left: A long narrow Venetian glass ashtray shaped like a gondola boat, high curved upturned ends. Translucent yellow and aqua blue with a small clear pedestal foot and glass rests on the rim.
Row 4 right: 1950s French golden yellow glossy triangular bistro ashtray, three clipped angular corners, circular round central well, three cigarette rest notches and navy blue horizontal dashes on the outside faces.
```

図版42・43は日本と海外の紙巻きたばこ、図版44・45は灰皿です。箱の図柄や色、文字、付録、灰皿の装飾は創作用にアレンジしています。寸法や製作年代、実物の意匠は各資料の解説と出典で確認してください。

## 図版46

`cig-tw-new-paradise`、`cig-tw-shuang-shi`、`cig-tw-long-life`、`cig-dji-sam-soe`、`cig-sampoerna-a-mild`、`cig-esse`、`cig-raison`、`cig-bohem`

```text
Eight separate historical cigarette packages for an adult East and Southeast Asian design archive. One complete small box or tin per cell, with no extra objects, no people or lettering, no legible words, no trademarks. Packets in 3/4 perspective, placed at slightly different angles. Paper creases, wear and fine metallic printing; avoid white highlights blending into background. Respect the grid strictly.
Row 1 left: A Taiwanese 1948 broad rectangular paper cigarette box lying on its long side with an intricate tiny green and azure pastoral landscape of a lakeshore and trees on the long front, narrow golden sealing strip.
Row 1 right: A delicate 1950 mint-green paper packet, two black-white magpies with wings high facing one another around a small vermilion medallion. Blue seal strip over the top.
Row 2 left: 1950s cylindrical yellow cigarette tin with a closed round gold metal lid and a white crane with long black legs beneath a stylized red sun, red panel at its base.
Row 2 right: A wide flat antique East Indies ochre yellow hinged paper cigarette packet from the 1910s with a black border made of delicate ornaments and a centered white panel trimmed with red and fine black stars.
Row 3 left: A flat 1980s white paper box with rich scarlet diagonal angular geometric brush motifs across the front, silver seal on top.
Row 3 right: A quite narrow tall silver-white super-slim cigarette pack from 1990s Korea, muted jade graphic vertical lines on a pearl frosted paper finish, thin gold band.
Row 4 left: Korean white and cobalt-blue rectangular cigarette box, very pale flowing waves and a tiny dark abstract silhouette of a seated cat formed from curves on the white face.
Row 4 right: Upright modern tobacco-brown textured cigarette pack with a wide printed bronze cigar band motif across the middle and dark chocolate pinstripes at the bottom. No real cigars.
```

## 図版47

`cig-superiores`、`cig-memphis`、`cig-salem-aleikum`、`cig-gitanes`、`cig-ernte-23`、`cig-bisonte`、`cig-smart-export`、`cig-ducados`

```text
Museum catalogue of eight different European historical cigarette packets. All single complete packages in slight three-quarter view. Empty space on all edges, including the top and bottom. Unlettered, only geometric designs, engraving or decorative motifs. No text, letters, digits, logos, people, outside props or loose cigarettes. Historically worn paper and crisp ink rendering. Keep each package within its cell.
Row 1 left: small nineteenth-century Spanish bundle, 25 unlit cigarettes fully wrapped in yellowing folded tan paper and encircled with a dark red paper band decorated by fine gold rectangular borders and a single engraved ornamental rosette; very simple.
Row 1 right: an 1897 Austrian flattened horizontal packet with teal blue and ivory ornament, showing a small desert pyramid with two Egyptian palm trees as an engraving on a label, rolled paper edges.
Row 2 left: a closed ornate small Dresden antique cigarette box in muted brick red, black and gilt, gold arabesques and an engraved central shield with an Ottoman dome.
Row 2 right: a wide closed deep navy blue French paper packet, white swirling fan and three dancing abstract white ribbon shapes. No text.
Row 3 left: an interwar German cigarette box in marigold orange with clean green circular border on front, mustard sides, tiny line drawing of a ship's bow, 1925 graphic design, closed.
Row 3 right: Spanish 1930s soft cigarette pack, diagonally placed, front depicting a dark maroon bison cave painting on warm pale yellow stock, dark red sides and ochre top.
Row 4 left: upright 1950s Viennese cream soft pack, rounded corners, striking red solid disk and two thin horizontal vermilion bands, folded foil at top, slight creases.
Row 4 right: closed tall Spanish 1960s rectangular white box with a rich cobalt navy section at the upper third, a small decorative gold heraldic motif and two pale-blue horizontal stripes.
```

## 図版48

`cig-mogul`、`cig-hollywood-br`、`cig-viceroy`、`cig-eve`、`cig-more`、`cig-merit`、`cig-fact`、`cig-capri`

```text
Historical graphic design specimens for an adult museum archive, eight different closed cigarette packs of North and South America at different periods, recognizable by shape and palette. A bit worn. No text, no letters, no digits, no logos. One centered three-quarter-view box per cell with space all around, no loose items. Nothing outside packets. Different lengths and proportions but all viewed from slightly above.
Row 1 left: a very flat long antique New York 1890s ivory and dark cyan engraved paper box. Gold Egyptian winged disk motif, two small pyramids, ornamental framing and a broken plain dark paper seal.
Row 1 right: an upright slightly crumpled early Brazilian white soft pack, with angular layered red, tangerine and navy mountain silhouettes across the middle of the broad face, folded top, white seal.
Row 2 left: 1930s US cigarette pack with a rich burgundy red top half and an off-white bottom half, tiny heraldic motif in gold, silver foil visible along the folded ends. Short and broad.
Row 2 right: 1970s long slender rectangular pearly white cigarette pack tilted slightly right with a fine illustration of delicate small pink, violet and yellow flowers curling upwards from the base with soft green leaves.
Row 3 left: a notably elongated and slender US 1970s pack made of deep chestnut brown and burgundy paper, two hairline gold stripes along the rim, reflected warm amber on one face.
Row 3 right: A wide 1970s white box, golden yellow lower panel and narrowly spaced thin dark navy blue horizontal lines across the top half with a tiny geometric crest, straight angled perspective.
Row 4 left: 1970s utilitarian cool white and blue grey packet with a row of interlocking brick-red and dark blue angular chevron shapes crossing its front. Closed, worn paper folded over top.
Row 4 right: a very thin tall late 1980s off-white packet with fragile turquoise, pale blue, and pink diagonal stripes fluttering up one corner. Slightly rotated to show its long side.
```

## 図版49

`cig-tengu`、`cig-sun-rice`、`cig-airship`、`cig-shinsei`、`cig-cherry-1970`、`cig-lucia`、`cig-the-peace`、`cig-sunny-gold-8`

```text
A museum plate with eight individual Japanese historic cigarette packages. Observe precise evenly spaced grid with blank margins above and below each package. Lying on the surface tilted slightly to show faces, slight wear. One complete packet per cell. Decoration only, no lettering, no text, no numbers, no real logos. No loose cigarettes. From upper left:
Row 1 left: 1880s cream narrow paper box with a fine woodcut illustration of an antique vermilion-red traditional Japanese long-nosed tengu theatrical mask in profile with a black cap and a decorative black and red frame.
Row 1 right: 1890s early paper packet of long horizontal proportions with a delicate sepia and cobalt frame surrounding a Japanese woodblock design of sunrise over water. Strong red sun with thin gold beams on a pale background.
Row 2 left: 1910 landscape-oriented flat metal rectangular cigarette tin with slight rust at the rim; color lithographed panorama of a small elongated silver antique dirigible and a tiny biplane floating above a mountain range and sky-blue horizon on the lid.
Row 2 right: a 1949 unfiltered soft short rectangular paper pack, slightly creased, warm brick red and cream interlocking stepped triangular geometric motif with a white eight-pointed star and thin navy stripe.
Row 3 left: an early 1970s upright cream soft paper packet with folded foil at the top. An elegant self-contained large ruby-red cherry blossom motif centered on the cream panel and a broad scarlet band at the base.
Row 3 right: 2000s slim tall pearl-white cigarette box with a very fine restrained pale rainbow light refraction effect in a gently arched wave with lilac, pale pink, turquoise and gold, silvery sides.
Row 4 left: a flat slim midnight navy blue rectangular metal cigarette tin, long side horizontal, rounded gold metal rim, a single delicate engraved gold flying bird motif at the center and small gold hinges on the edge. Lid closed.
Row 4 right: a closed upright contemporary dark charcoal gray rectangular cigarette pack with abstract geometric circular gold and lemon yellow swirl pattern and a small bright green dot, vertical silver accent.
```

図版46は台湾・インドネシア・韓国、47は欧州、48は米国・ブラジル、49は日本の紙巻きです。箱や缶を見分けやすいように、図柄と配色は創作用にアレンジしています。

## 図版50

`cig-glory`、`cig-corona-jp`、`cig-fuji`、`cig-pearl`、`cig-ikoi`、`cig-midori-jp`、`cig-olympias`、`cig-marina`

```text
A museum plate of eight historic Japanese cigarette packets between 1928 and 1976. Lay each closed paper box at a slight angle, showing one narrow side and the whole main face. All eight distinct. Do not draw words, inscriptions, numbers, letters, brand marks or logos. No loose cigarettes. Printed pictures on each box only. From top to bottom:
Row 1 left: small horizontal ivory and pale golden yellow paper box from 1928, decorative Japanese imperial era commemorative illustration of a pair of elegant cranes in flight among mauve and red flowing clouds with delicate gold edging.
Row 1 right: 1946 slightly shabby thin landscape rectangular packet with a large annular eclipse, black circle with a burning gold rim and coral orange sun rays on a deep indigo sky.
Row 2 left: slim early 1950s horizontal slide drawer cigarette box, illustration of Mt Fuji with a snow cap, white peak on dark blue with fine gold framing lines, pale sage foothills, a sliver of inner drawer visible.
Row 2 right: late 1950s vertical cream and pale pink folded paper pack with a fine silver stripe near the top, large detailed printed illustration of an open pearl oyster shell with one pearl on its blue-green inner surface.
Row 3 left: soft pack, vertical, warm brown ochre sides with a bright yellow folded top, small horizontal white stylized flock of swallows on the front, 1950s utilitarian design.
Row 3 right: a mint green, cream and forest green upright mid-century paper pack. Printed geometric diagonal panels and a small pattern of three mint leaves, fine creased corners.
Row 4 left: a slim Japanese 1963 commemorative horizontal paper drawer box with a stylized ancient Greek running athlete silhouette printed in brick-red on a buff ground, fine geometric key pattern on blue border, no Olympic symbols.
Row 4 right: white and bright navy upright 1970s paper packet, bold graphic wind-filled white sails of a ship on a cobalt sea with a little red pennant, geometric red and yellow stripe.
```

## 図版51

`cig-tw-red-jasmine`、`cig-export-ca`、`cig-tw-shichisei`、`cig-parliament`、`cig-tw-akebono`、`cig-lark`、`cig-winfield`、`cig-brandon-slims`

```text
A museum plate of eight distinct historical cigarette packets, slightly tilted on a tabletop. All graphics printed on paper board, showing fine creases and slight wear. One complete closed box in each cell. Leave clear vertical separation. No lettering, no logos, no numerals, no loose cigarettes. From upper left:
Row 1 left: 1922 Taiwanese small thin vermilion red flat horizontal packet with antique golden linework and a botanical illustration of two pale jasmine blossoms on a sprig, cream border.
Row 1 right: 1935 vintage Canadian cigarette soft pack, upright cream packet with a small green Scottish tartan patterned shield, broad navy and red tartan stripe across the bottom and a thin border.
Row 2 left: 1930 thin horizontal packet, emerald green, antique pale ink landscape of a mountain range with seven little cream-colored stars in the sky, printed fine border.
Row 2 right: 1956 classic upright white hard flip-top box with bright medium blue upper panel and a pair of very fine gold line accents, small abstract column pattern. Spare and clean.
Row 3 left: 1935 small thin rectangular horizontal box in blue and white, intricate vintage ocean woodcut print of a wooden double masted junk with battened sails and a rising pale sun on the waves, white edging.
Row 3 right: a soft upright 1960s American deep burgundy-red packet, folded edges, an engraved tiny gold songbird on a plain dark wine field with double fine white border and silver foil edge at top.
Row 4 left: stout slightly wider upright 1976 red-orange and ivory pack with navy diagonal broad stripe, small gold oval at center, 1970s geometric design.
Row 4 right: a notably wide rectangular folded 1988 forty-cigarette carton, landscape format, pearl grey-white with angled modern bands of dusty lilac, golden ochre and dark teal, stylized pinstripes. No letters.
```

図版50には昭和の日本の紙巻きを、図版51には台湾、カナダ、米国、オーストラリアの紙巻きを描きました。包装の図柄と配色は創作用にアレンジしています。

## 歴史的な銃の追加100点（v1.4.31）

`historical-firearms-2.json`の古式銃16点、小銃44点、拳銃40点を個別に作図しました。手銃の筒、二式小銃の接合部、アレン・ペッパーボックスの銃身の束など、各資料の特徴を反映したSVGです。既存のイメージ図と同じ紙の背景に重ね、資料IDごとにWebPに変換しました。

## 歴史的な銃の追加100点（v1.4.29）

図版52・53の各8点は、淡いベージュの紙に古い銃を横から描くよう指定して生成しました。2列4段に並べ、文字、人物、弾薬は入れていません。以下の資料IDは左上から行ごとに左、右の順です。

| 段 | 図版52（古式銃） | 図版53（拳銃） |
| --- | --- | --- |
| 1 | `nuremberg-puffer`、`crossbow-wheellock` | `colt-paterson`、`colt-walker` |
| 2 | `japanese-bajo`、`japanese-ozutsu` | `colt-dragoon`、`colt-pocket-1849` |
| 3 | `korean-matchlock`、`ottoman-miquelet` | `colt-police-1862`、`lemat-revolver` |
| 4 | `moukhala`、`albanian-tancica` | `starr-revolver`、`adams-revolver` |

残る84点（古式銃12点、小銃40点、拳銃32点）は、銃床の輪郭、金具の位置、木部の色、弾倉や握りの形を資料ごとに描き分けたSVGを紙地に重ねました。100点とも個別に余白を調整し、720×405ピクセルのWebPに書き出しました。図は型式や地域による外観の違いを示すためのもので、収蔵品の刻印や装飾をそのまま再現したものではありません。

## 図版54〜62（葉巻72点）

先頭の共通部分に、以下の葉巻用の指示と各図版の本文を順番に続けました。資料IDは各段の左、右の順です。帯の意匠や葉の色は創作です。長さや太さは資料の詳細欄を参照してください。

```text
Adult museum catalogue plate of eight unlit cigars, centered exactly one object per grid cell. A cigar is a SINGLE realistic long slender cylinder of textured brown tobacco leaf with delicate veins and a very fine spiral leaf seam. Show it lying flat horizontally from left to right, slightly diagonal, the smoothly capped head at LEFT, an unburnt cut flat foot at RIGHT showing finely packed leaves. Preserve the shape and slenderness ratios below. Light falls from upper left. The colored narrow decorative cigar bands wrap near the left end, distinct illustrated motifs on paper, NO text, NO brand logos, NO letters, NO markings resembling letters. No cigarette filters, boxes or other objects. Keep every subject comfortably inside its own cell at about 74% of cell width, leaving ample clear ivory margins. Alternate angles (sloping up to right, sloping down to right) by about 14 degrees. The 8 cells from upper left, in reading order:
```

### 図版54

`cigar-blind-faith-gordo`、`cigar-liga-privada-9-viva`、`cigar-san-lotano-dominicano`、`cigar-alma-fuego-flama`、`cigar-tavicusa-toro`、`cigar-vegafina-1998-vf52`、`cigar-gurkha-ghost-gold`、`cigar-balmoral-connecticut`

```text
Row 1 left: Fat 6:1 cinnamon wrapper, wide ivory band with paired ultramarine geometric diamonds and thin gold border.
Row 1 right: Slender 8:1 oily deep coffee brown leaf, ivory paper band with fine hand drawn black vine ornament.
Row 2 left: 7:1 dark caramel, blue and gold band with a scalloped oval landscape and thin second band at foot.
Row 2 right: Very slender long panatela 11:1, rich medium brown, three bright red bands, two by the cap, one around the foot, copper sun.
Row 3 left: 8:1 near black leaf, elaborate ochre and umber architectural medallion on warm grey band.
Row 3 right: 6.5:1 reddish walnut, broad ivory band with a black curved inset and two thin gold stripes.
Row 4 left: 6:1 medium reddish tan, ornate dark band with gold filigree and a ghostly smoke-grey floral rosette.
Row 4 right: Short 5.6:1 light tan leaf, a tiny leaf tail on the left end, crimson and cream engraved crest band with a narrow pearl strip.
```

### 図版55

`cigar-alma-fuerte-robustus`、`cigar-rey-mundo-reina`、`cigar-tatuaje-me-ii`、`cigar-dias-gloria-gordo`、`cigar-turrent-san-andres`、`cigar-vegafina-great-wall`、`cigar-viva-la-vida`、`cigar-cuellar-black-forest`

```text
Row 1 left: Stout 6.4:1 dark espresso, near square pressed body, elaborate gold sunburst on broad black band and thin dark band on foot.
Row 1 right: Exceptionally slender 12.5:1 chestnut lancero, tiny twisted leaf tip on left and two narrow bands white with pale blue and scarlet with silver edges.
Row 2 left: Long 8.7:1 coffee-black leaf, black band with a little golden lily and fine silver lines.
Row 2 right: Thick 6.6:1 caramel leaf, a decorative red and gold oval band with tiny gold rays, second thin red band.
Row 3 left: 6.5:1 dark chocolate leaf and antique bronze band with dark jade geometric stepped pattern.
Row 3 right: 7:1 ochre brown, pointed pyramid tapered head on LEFT and flat foot, red and cream band with finely drawn landscape in gold.
Row 4 left: 5.9:1 short thick mahogany wrapper, wide black band with tiny golden crown and a second red stripe.
Row 4 right: 6.7:1 dark umber, cool green band with silhouettes of evergreen trees in gold, cream edging.
```

### 図版56

`cigar-enclave-connecticut`、`cigar-cumpay-maduro`、`cigar-leonel-classic`、`cigar-jacobs-ladder-presidente`、`cigar-kintsugi-robusto`、`cigar-zino-nicaragua`、`cigar-davidoff-dominicana`、`cigar-perdomo-10-epicure`

```text
Row 1 left: Figurado with a taper to a narrow pointed left cap, tan silky leaf 8:1, large illustrated aqua blue mountain band on ivory.
Row 1 right: Dark chocolate 6:1, deep brown satin band with a copper disc emblem and fine copper scrollwork.
Row 2 left: Long slender honey gold Churchill 9:1 with burnished royal purple, cream and gilt narrow heraldic band.
Row 2 right: Very long and slender deep brown 12:1, matte black and white bands depicting a tiny golden ladder, dark brown foot ribbon.
Row 3 left: Medium caramel 6.4:1 Honduran robusto, a broad midnight blue band across which irregular gold kintsugi seams trace a pattern like cracked porcelain.
Row 3 right: Stout 6:1 golden tan, vivid canary yellow band with a small triangular black notch and hairline charcoal borders.
Row 4 left: Reddish dark natural leaf 6.3:1, simple cigar band with a central white oval medallion, shimmering gold edging and a slim second pale white band.
Row 4 right: Flat-sided box-pressed dark espresso leaf, thick 7:1, elaborate scarlet, old-gold and black wide ornamental paper band with an empty shield and a red foot band.
```

### 図版57

`cigar-1502-aniversario`、`cigar-great-wall-mao`、`cigar-american-double`、`cigar-cumpay-lancero`、`cigar-principle-martinique`、`cigar-drew-20-acre`、`cigar-cosecha-149`、`cigar-avo-caribe`

```text
Row 1 left: Deep caramel 7.6:1 toro with broad midnight blue, silver and grey band showing a small sun dial.
Row 1 right: Reddish chestnut 8:1 traditional cigar with a scarlet and gilt oval band depicting a mountain fortress and a narrow yellow secondary band.
Row 2 left: Thick honey brown 6.3:1, a vintage American engraved farm landscape on a large red white and blue scalloped cigar band.
Row 2 right: Long thin lancero 12:1 chestnut leaves with dark burgundy paper band and copper line drawing of a smoking volcano, tiny twisted leaf cap.
Row 3 left: Very slim elegant 12:1 golden lancero, green and ivory band featuring tiny palm tree and blue ocean surf, fine gilded border.
Row 3 right: Tan 7.4:1 Connecticut shade leaf, one broad cream and forest green band with delicate illustration of a barn and rows of crops.
Row 4 left: Very short stout 5:1, red brown leaf with a golden central circle upon a black band, slim burnt orange lines at either side and a slim orange foot band.
Row 4 right: 7.4:1 blonde caramel, high contrast geometric turquoise and bold coral band with thin ink arcs and fine white borders.
```

### 図版58

`cigar-aganorsa-aniversario`、`cigar-artista-midnight`、`cigar-casa-1910-coronela`、`cigar-villiger-1888-coronita`、`cigar-copan-rosas`、`cigar-davidoff-dragon`、`cigar-el-baton-belicoso`、`cigar-allegiance-confidant`

```text
Row 1 left: Very dark box pressed 6:1 stout cigar with double broad maroon paper band and golden tobacco leaf ornament.
Row 1 right: 6:1 dark coffee wrapper with an indigo paper band surrounding a moonlit constellation of silver stars.
Row 2 left: 6:1 substantial red-brown leaf, ornate aged parchment band with raised red rose, antique copper frame, red foot ribbon.
Row 2 right: Thin 8:1 caramel brown coronita, round scalloped gold band with elegant red enamel and gold edges.
Row 3 left: Slender 8.4:1 warm umber leaf almost covered by a pale smooth cedar sheath open at both ends, cream and cranberry gold floral band at cap.
Row 3 right: Very long 10:1 chestnut double corona, elaborately embossed red and gold stylized dragon band, red foot ribbon.
Row 4 left: Short 5.7:1 reddish brown with the left tip tapered like a bullet to a point, short belicoso, navy and ivory shield band.
Row 4 right: 7.4:1 honey brown leaf, matching emerald green and gold elaborate laurel bands, green foot ribbon.
```

### 図版59

`cigar-los-statos-limited`、`cigar-luciano-y-panda`、`cigar-cohiba-riviera`、`cigar-great-wall-gj5`、`cigar-aurora-120`、`cigar-joya-cinco`、`cigar-dias-gloria-brazil`、`cigar-perdomo-30-torpedo`

```text
Row 1 left: Deep chocolate 7:1 brown, broad old gold band with a red central floral cartouche and a dark ribbon at foot.
Row 1 right: 7.4:1 red brown, modern black and white paper band with a stylized patch of forest in black ink.
Row 2 left: Thin long box pressed dark lancero 12:1, black and silver check pattern with narrow crimson accent on the band.
Row 2 right: Long thin lancero 12.6:1 rich brown, elaborate scarlet and gold band illustrated with a curling cloud, gold band around foot.
Row 3 left: Medium ochre stout 6.4:1 robusto with an elaborate golden lion medallion and sunrise-colored rays on red, burgundy secondary band.
Row 3 right: 8.7:1 long dark brown leaf, wide bright teal band with five gold dots and an embossed copper wavy pattern.
Row 4 left: Dark Brazilian wrapper, figurado with taper to a point on left, 7.7:1, forest green band with yellow golden rays.
Row 4 right: Pale gold tan torpedo 8.3:1 with a long smooth point on the left, champagne and gold band and a lacy ivory foot ribbon.
```

### 図版60

`cigar-black-label-eletto`、`cigar-titan-redemption`、`cigar-casdagli-epicurist`、`cigar-villiger-1492-discovery`、`cigar-oliva-mareva`、`cigar-fuente-hemingway`、`cigar-carrillo-endure`、`cigar-pulpo-eel`

```text
Row 1 left: Very short thick deep espresso 5.5:1, monochrome black label with thin ivory engraved filigree and star, black foot band.
Row 1 right: Medium chestnut robusto 6.4:1, large circular antique bronze medallion and burgundy ribbon.
Row 2 left: Extra short very stout 5:1 hazel wrapper with indigo band and pair of fine crossing golden sabres on silver medallion.
Row 2 right: 6.5:1 honey brown robusto with a powder blue band carrying an old map and a tiny gold compass rose.
Row 3 left: Slender 7.8:1 caramel mareva with two very narrow bands in red, gold and royal purple.
Row 3 right: Slender 8.3:1 perfecto shape tapering at both ends, dark leaf wrapper and a black and crimson engraved sunburst band.
Row 4 left: 7.4:1 dark reddish brown, a broad cream band showing a distant tree on an ochre landscape and a thin blue secondary band.
Row 4 right: Very long slender lancero 12:1 blackish leaf wrapper, a large gold engraved octopus motif on an orange-red band at the left, thin red foot ribbon.
```

### 図版61

`cigar-buffalo-ten`、`cigar-cle-25`、`cigar-selva-aniversario`、`cigar-vegafina-vulcano`、`cigar-perdomo-seventy`、`cigar-padron-95`、`cigar-aladino-sumatra`、`cigar-zamorano-danli`

```text
Row 1 left: 7.6:1 straight medium brown box pressed toro, off-white band with tiny buffalo silhouette printed in brown.
Row 1 right: 6.4:1 sturdy rich brown with a silver and black notched band over an ivory tissue wrap on lower half.
Row 2 left: 7.4:1 natural warm brown on a broad silver and sky blue patterned band with a single delicate flower.
Row 2 right: Short thick 6:1 cinnamon brown cigar, dark grey volcanic mountain paper band with fiery orange trim.
Row 3 left: Very thick 6.4:1 heavy sun grown leaf, wide scarlet border to a complex ochre and black ribbon, yellow foot band.
Row 3 right: Short stout 5:1 box pressed chestnut, angular with pale brown and gilt band with two ivory ovals, a thin gold band underneath.
Row 4 left: 7.4:1 smooth hazelnut brown, a forest green and copper band engraved with a ship and a second dark band at foot.
Row 4 right: 6.4:1 woody brown, a simple yellow, red and green band with a curving leaf and thin sepia border.
```

### 図版62

`cigar-saint-luis-rey`、`cigar-rafael-gonzalez`、`cigar-juan-lopez`、`cigar-quintero`、`cigar-flor-de-cano`、`cigar-leon-jimenes`、`cigar-aurora-100`、`cigar-padron-1926`

```text
Row 1 left: classic chestnut straight cigar 7 times as long as wide, ornate red and cream oval band in a gilt frame.
Row 1 right: very slender 10:1 Lonsdale, fine russet wrapper, discreet black band with tiny gold lozenge.
Row 2 left: stout ochre-brown robusto 6:1, elaborate white band with round scarlet seal and gold scallops.
Row 2 right: small rustic mid-brown cigar 6:1, fine papery veins, simple narrow white and red band.
Row 3 left: russet Cuban cigar 6:1 with a floral gold and crimson band and a second red band bordered in silver.
Row 3 right: graceful long 9:1 honey blond Connecticut wrapper, dark purple and gold band with elaborate leaf pattern.
Row 4 left: deep caramel Dominican cigar 7:1, white and copper anniversary band featuring golden sunburst.
Row 4 right: dark chocolate brown box-pressed cigar with distinctly flat sides and square end 6:1, brown and gold oval band layered over a wider cream band.
```
