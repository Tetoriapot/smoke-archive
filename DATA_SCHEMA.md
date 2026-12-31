# データ仕様

## 図鑑資料

型定義は`src/types.ts`の`Item`です。データは`src/data/`のJSON配列に保存し、`index.ts`で図鑑ごとに集約します。カテゴリーIDと資料IDは両図鑑を通して一意にします。

| 図鑑 | データ | カテゴリーID |
| --- | --- | --- |
| 銘柄・喫煙具 | `smokingCatalog` | `cigarette`、`cigar`、`pipe`、`shisha`、`vape`、`heated`、`kiseru`、`ryo`、`snuff`、`chew`、`lighter`、`match`、`ashtray` |
| 銃・護身具 | `armsCatalog`（`arms.json`、`historical-firearms.json`、`historical-firearms-2.json`） | `handgun`、`rifle`、`antique`、`japanese`、`shield`、`armor`、`alarm`、`knife` |

`id`は表示名に依存しない英数字・ハイフンの固定識別子です。`kind`は`brand`、`product`、`type`のいずれかで、ブランド・個別製品・器具の型式を区別します。別名表記を別項目として数えません。同一のブランドとその製品を件数の水増しのために併記しません。

`introducedYear`は対象自体の発売・登場年です。ブランド項目では、ブランドの創設・登場年を使えます。個別製品にブランドの設立年を流用しません。設計・特許・登録・収蔵品製作の年だけが分かる場合、年フィールドは`null`にして`facts.history`に正確な意味を書きます。`discontinuedYear`は確認できた販売終了年です。製造中止年しか分からない場合は`null`にして履歴で区別します。

`status`は`current`、`discontinued`、`unknown`です。資料が公式サイトに残っているだけでは`current`にしません。製造中止が確認できた資料は`discontinued`とし、販売終了日が未確認であることを履歴に示します。年月の根拠は`dateSourceIds`、状況の根拠は`statusSourceIds`に保存します。

銃の型式に軍の採用年を使う場合は、`facts.history`で採用した組織と年を明記します。博物館の収蔵品の製作年や試験の開始年だけが分かる場合、`introducedYear`は`null`です。

`facts`の共通項目は`manufacturer`（製作者・製造元）、`origin`（国・地域）、`history`（歴史）、`appearance`（外観）、`culture`（文化）の5項目です。銘柄・喫煙具では従来どおり`aroma`（香味）、`advertising`（広告）、`japanImage`（日本での通俗的イメージ）を含む8項目を使います。

詳細画面と、片方の図鑑の資料だけを書き出すCSVでは、図鑑ごとの項目名を使います。両図鑑の資料をまとめて書き出すCSVは、並び順にかかわらず8項目です。共通項目の列名は両図鑑の内容に合わせ、銃・護身具にない3項目とその確実性・出典IDは空欄にします。

各項目に`text`、`confidence`、`sourceIds`を持たせます。`confirmed`は出典で確認した内容、`attributed`は出典側の評価・説明、`unverified`は未確認です。確認できない内容は本文でも「未確認」と明示します。

`creative`には人物設定の提案を保存します。`summary`は短い説明、`rationale`は王道の選定理由、`counterpoint`は対比の案です。`matches`と`gaps`には`src/constants.ts`の人物条件だけを使います。職業・所得・性格との実証的な関係を示すデータではありません。`gestures`と`props`も演出案です。

`tags`は複数指定時にANDで検索します。`palette`は創作用のHEX配色で、公式ブランドカラーを意味しません。`relatedIds`には同じ図鑑の別の資料IDだけを指定します。

`sources`はID、タイトル、発行元、HTTPSのURL、確認日、確認範囲を持ちます。出典IDを共有する場合は、同じ定義を使ってください。確認日は実際に内容を確認した日で、資料の発行日とは別です。

## 旧版の所作データ

所作辞典の画面を削除した後も、元の資料と出典は保持します。詳細画面の「小道具」欄には`creative.props`だけを表示します。`creative.gestures`は図鑑のJSONに残します。

`Gesture`は実際の文化・技術を述べる`description`と、創作上の演出案である`staging`を分けます。感情と仕草の関係を裏付けなく一般化しません。説明に根拠がない場合は`confidence`を`unverified`にし、本文にも明記します。

## ブラウザーの保存データ

現在のアプリが読み書きするのは、表示モードの`smoke-archive:theme:v1`だけです。値はJSON文字列の`"dark"`または`"light"`です。

旧版の`smoke-archive:notebook:v1`にはバージョン番号と人物設定の配列、`smoke-archive:favorites:v1`には資料IDの配列が保存されていました。現在のアプリはこれらのキーを参照、更新、削除しません。旧版の人物設定に含まれる所作や独自のキーもそのまま残ります。
