> **配布版（ビルド済み）** — 本パッケージはビルド済みファイルのみを含みます。
> 利用は無償（商用可）ですが、**改変・再配布はできません**（LICENSE.txt 参照）。
> 機能追加・改修のご依頼は有償で承ります → https://parelabo.com （contact@parelabo.com）

## インストール

```bash
npm install @sano1023/rs-diagram
```

npmjs.com の公開パッケージです。ログインやトークンは不要です。
更新・旧レジストリからの移行の詳細は [共通インストール手順](https://github.com/sano1023/rs-package/blob/main/INSTALLING.md) を参照してください。登録済みバージョンは [npm](https://www.npmjs.com/package/@sano1023/rs-diagram) で確認できます。以下のパッケージ名による import は Vite などのバンドラ向けです。

<details>
<summary>npm レジストリを使わない場合（GitHub tarball 直指定）</summary>

```bash
npm install https://github.com/sano1023/rs-package/raw/main/tarballs/rs-diagram-0.7.0.tgz
```
</details>

## 使い方

### バニラ JS（ESM・バンドラあり）

```js
import { createRSDiagram } from '@sano1023/rs-diagram';
import '@sano1023/rs-diagram/rs-diagram.css';   // スタイル（バンドラ経由）

createRSDiagram(document.querySelector('#app'), { /* オプション */ });
```

### `<script>` タグ（CDN・ビルド環境不要）

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@sano1023/rs-diagram@0.7.0/dist/rs-diagram.css">
<script src="https://cdn.jsdelivr.net/npm/@sano1023/rs-diagram@0.7.0/dist/rs-diagram.min.js"></script>
<script>
  // 公開APIはグローバル RSDiagram に載る
  RSDiagram.createRSDiagram(document.querySelector('#app'), { /* オプション */ });
</script>
```

### Vue 3

```js
import { RsDiagram } from '@sano1023/rs-diagram/vue';
import '@sano1023/rs-diagram/rs-diagram.css';   // スタイル（バンドラ経由）
```

```vue
<template>
  <RsDiagram />
</template>
```

### React 18 / 19

```jsx
import { RsDiagram } from '@sano1023/rs-diagram/react';
import '@sano1023/rs-diagram/rs-diagram.css';   // スタイル（バンドラ経由）

export default function App() {
  return <RsDiagram />;
}
```

> `vue` / `react` は peerDependency です（バンドルには含みません）。アプリ側のものが使われます。

---

# rs-diagram

依存ゼロのSVG作図・ダイアグラムライブラリです（現在 v0.7）。

- **宣言的**: `nodes` / `links` の配列を渡すだけで3行で図が出る。独自DSLもクラス継承も不要
- **依存ゼロ**: ランタイム依存なし。ビルド済みの ESモジュールをパッケージから import できる
- **プラグインアーキテクチャ**: ノード形状・リンク形状はプラグイン（`defineNodeType` / `defineLinkType`）。組み込みの rect / diamond / orthogonal 等もすべて同じAPIで実装
- **model が唯一の真実**: ドラッグもリサイズも接続もすべて「modelへのコマンド適用 → viewはmodelから再描画」。undo/redo は全編集操作に自動対応
- **エディタ = ビューア**: `readOnly: true` の切り替えだけで読み取り専用ビューアになる（クリックイベントは生きる）
- **v0.1 の機能**: 6種の組み込み形状 / straight・orthogonal リンク＋矢印 / クリック・Shift・矩形選択 / ドラッグ移動・8方向リサイズ / アンカーD&Dで接続作成 / グリッドスナップ・整列ガイドライン / パレット / コンテキストメニュー / undo・redo / JSON入出力 / SVG・PNGエクスポート
- **v0.2 の機能**:
  - **パン/ズーム**: スペース or 中ボタンドラッグでカメラ移動、Ctrl+ホイールでカーソル中心ズーム、ホイールでスクロール。`setView/getView/resetView/zoomToFit` API
  - **自由な線/矢印**: パレットの「線を引く/矢印を引く/両矢印」をクリック→キャンバスをドラッグ。端点はノードに置くと自動接続、空白なら座標端点（`from: {x, y}`）。**リンクのクリック選択・Delete削除・端点ドラッグでの付け替え・自由線の移動**に対応
  - **画像**: 画像ノードをパレットから置く／ダブルクリックでファイル選択→dataURLで内包（保存JSONに含まれ、PNG出力も汚染なし。大きい画像は自動縮小）
  - **スタイルバー**: 選択すると上部に表示。ノード=塗り/枠/文字色、リンク=線色/太さ/破線/矢印（両矢印可）をその場で変更（undo可）
  - **入出力**: `exportJSON({download})` / `importJSONFile(file)` / `loadFrom(url)` / `saveTo(url)`（fetchでAPI送受信）
  - **スタンプ**: 絵文字スタンプノード（`type: 'stamp', emoji: '⭐'`）。パレットに⭐✅⚠️👍を同梱
  - **ラベル編集**: ノードをダブルクリックでその場編集（Enter確定・Shift+Enter改行・Esc取消）
- **v0.3 の機能**:
  - **自動レイアウト**: `diagram.layout('tree' | 'layered' | 'grid' | 'radial')`。DOM非依存の純粋関数（`layout.js`）。undo可能で、重なりが解消される
  - **日本語業務テンプレ**: `createRSDiagram(el, { template: 'orgchart', data })` で定番図が一発生成。**組織図 / 稟議・承認フロー / ER図 / ネットワーク構成図 / 座席表**（専用ノードタイプ＋サンプルデータ＋レイアウトのプリセット）
  - **bezier リンク・障害物回避ルーティング**: `router: 'bezier'`（滑らかな曲線）/ `router: 'avoid'`（間のノードを避けて迂回する直交配線）
  - **ポート**: ノード上の明示的な接続点 `ports: [{ id, position }]`（position は `'left'` 等の辺名か `{ x, y }` 割合）。ポートの●からドラッグで `from: { node, port }` 接続
  - **リンクラベル**: `label` を経路上に表示（`labelT` で位置比率指定）。選択してハンドルをドラッグで自由移動（undo可）
  - **リンク再接続**: 選択したリンクの端点◯をドラッグでノード/ポートへ付け替え
  - **グループ化**: `diagram.group(ids)` で子を囲むコンテナを作成。グループ移動で子が追従、見出しの▶で折りたたみ（子を隠し、子へのリンクはグループへ再ルート）
  - **スイムレーン**: `lanes: [{ id, label, x, y, width, height }]`。レーン帯の移動で内部ノードが追従、ハンドルでリサイズ。`laneOf(nodeId)` で所属判定
  - **キーボード操作一式**: Tab/Shift+Tab（ノード巡回）・矢印キー（移動・Shiftで大きく）・Enter（ラベル編集）・Esc（解除）・Ctrl+G / Ctrl+Shift+G（グループ化/解除）
- **v0.4 の機能**:
  - **仮想化描画**: ビューポート外ノード/リンクの `<g>` を DOM から除去し、再入場で復元する（**model は不変・view だけを間引く**）。既定でON（`virtualize: false` で無効化、`virtualizeMargin` で先読み余白）。パン/ズームに追従し、**1,000ノードの図でパン/ズーム60fps**（実測: 可視域のみ約100ノードを描画、1フレーム1ms未満）
  - **差分描画（dirty節点のみ再描画）**: 各ノード/リンクを署名（signature）でキャッシュし、変化した要素の `<g>` だけを作り直す。移動は `transform` だけ更新して中身を再生成しないので、ドラッグ/選択の応答が軽い
  - **変更イベントストリーム（コラボ向け）**: すべてのコマンド実行を op 粒度の `{ type, payload }` 列へ細分化。`diagram.on('op', op => …)` で1 opずつ、`diagram.on('modelChange', e => e.ops)` で1コマンド分の op 列を受け取れる。**undo/redo も逆操作の op 列として流れる**ので、そのままサーバ同期の差分に使える（同期そのものはアプリ側の責務）。`diagram.getLastOps()` / `getRenderStats()` / `setVirtualize(on)` を追加
- **v0.5 の機能（エコシステム連携・opt-in）**: 同リポジトリの他パッケージと相互運用する。**連携先は import しない**（生成関数を「注入」で受け取るので rs-diagram 自体は依存ゼロのまま）。**連携先が未ロードでも図は壊れない**（自動フォールバック）。
  - **rs-chart 内包ノード**: `defineChartNode({ createRSChart })` が返すノードタイプを登録すると、`{ type: 'chart', chart: {...rs-chartのオプション} }` で**図の中に小型チャート（rs-chart 実体）**を持てる。チャートは SVG の `foreignObject` に埋め込まれ、ノードのドラッグ/選択/ズームにそのまま追従する。`updateNode(id, { chart })` で**図中のチャートがデータ追従**（ノード再構築時・削除時・破棄時にチャートは確実に destroy される）。`createRSChart` を渡さなければ純SVGの簡易バー（サムネイル）へフォールバック。「`defineNodeType` の draw 内で `createRSChart` を呼ぶだけで実現できる」ことの実証
  - **画像ノードの rs-image 編集**: `makeRSImagePicker({ createRSImageEditor })` を `options.imagePicker` に渡すと、**画像ノードのダブルクリックで rs-image のエディタがモーダル起動**し、トリミング/回転/文字入れ等の編集結果を dataURL でノードへ書き戻す。`createRSImageEditor` が無ければ既定のファイル選択へフォールバック
- **v0.6 の機能（家系図テンプレート）**: `template: 'familytree'` で **本人（ego）視点の家系図**が一発生成
  - 人物の配列だけ（`father` / `mother` / `spouse` の参照）から夫婦（union）を導出し、**上に直系祖先・同段に兄弟姉妹＋配偶者・下に子孫**が扇状に広がるアワーグラス配置。DOM非依存の純粋関数 `buildFamilyTree` が座標確定済みの nodes/links を返す
  - 夫婦は小さな結合点ノード（婚姻マーク）で結び、子はそこから orthogonal で降ろす（片親のみでも可）
  - 人物カードは氏名＋生没年・性別アクセント色・本人は強調＋「本人」バッジ。`image`（顔写真URL）で円形アバター、`url` でクリック遷移先を持てる（未知のプロパティも保持）
  - `panOnDrag: true`（v0.6の新オプション・全図種で使用可）で背景ドラッグのカメラ移動。読み取り専用＋本人固定の「サイト埋め込み」は `demo/familytree-embed.html` 参照
  - **大規模対応**: `makeRandomFamily({ size, seed })` で合成家系を生成（決定的）。**10,000人**でレイアウト41ms・初期化47ms・パン1フレーム中央値16.6ms（仮想化・ヘッドレスChromium実測）。あわせて一括ロード経路の O(n²)（重複IDチェック・自動採番の全件走査）を解消 — 全図種の大規模初期化が速くなる
  - **視点の切り替え**: `ego` を差し替えて再構築するだけで「その人視点の家系図」に組み替わる（視点から辿れない親族 — 例: 本人視点の叔父一家 — は隠れ、視点を移すと現れる）。デモは人物クリックで切り替え
- **v0.7 の機能（デザイン刷新・写真つきカード・詳細パネル）**:
  - **見た目を一新**: 明るい背景とドットグリッド・細い枠線・やわらかい影・角を丸めた折れ線・ピル型のリンクラベル・選択リング。`theme: 'light'（既定） | 'dark' | 'classic'` で切り替え（`classic` は v0.6 までの配色: 濃い枠線・方眼・直角の線・影なし）。独自の塗り色を指定したノードは、文字色が読みやすい方へ自動で切り替わる
  - **カードノード（`type: 'card'`）**: 顔写真・画像＋名前＋肩書き＋説明＋タグ＋バッジ＋状態ドット。デザイン6種（`horizontal` / `vertical` / `cover` / `compact` / `profile` / `minimal`）× 色づけ3種（`plain` / `tinted` / `solid`）。写真が無ければ名前からイニシャルのアバターを自動で作る
  - **詳細パネル**: `detail: true` で、アイテムをクリックすると**モーダル**（`mode: 'drawer'` なら図の右側に出るパネル）が開き、写真・説明・項目の一覧・リンクボタンを表示する。URL とメールアドレスは自動でリンクになる
  - **デザインを利用側で差し替え**: アイテムは `nodeDefaults`（一括指定）/ `defineCardVariant`（カードの独自デザイン）/ `defineNodeType` + `cardKit`（SVG の部品で自作）/ `defineHtmlNode`（HTML と CSS で自作）。詳細パネルは CSS 変数（`--rsd-detail-*`）/ `className` / `header`・`body`・`footer` の部分差し替え / `render` での全面差し替え
  - **閲覧ビューア向け**: `controls: true`（拡大・縮小・全体表示のボタン）/ `wheel: 'modifier'`（ページのスクロールを妨げない）/ `zoomBy()`
  - **テンプレート**: 組織図・家系図の人物が写真つきカードになり、`variant` / `tone` でデザインを選べる
  - **書き出しの修正**: 名前に改行なしスペースなどを含む図や、HTML を埋め込んだ図でも、SVG / PNG を正しく書き出せるようにした
- **ライセンス**: 無償（商用可）。改変・再配布不可。詳細は [LICENSE.txt](./LICENSE.txt) を参照してください。

対応ブラウザ: 最新の Chrome / Edge / Safari / Firefox（IE・旧ブラウザは非対応）

## デモ

```bash
# このリポジトリで
php -S localhost:8099   # または任意の静的サーバー
# → http://localhost:8099/rs-diagram/demo/ を開く
```

デモはパレット付きフローチャートエディタです。パレットからのD&D投入・ドラッグ編集・接続作成・undo/redo・保存/読込（localStorage）・SVG/PNGエクスポート・読み取り専用切り替えを試せます。

家系図デモは `/rs-diagram/demo/familytree.html`。35人のサンプル家系で、人物カードをクリックすると**その人視点の家系図**に組み替わります。

デザインのギャラリーは `/rs-diagram/demo/cards.html`。写真つきカードの全デザイン、テーマの切り替え、クリックで開く詳細パネル（モーダル / ドロワー）、デザインを差し替える4つの実例（モーダルの中身を自作・CSS 変数で配色を変更・`cardKit` で独自ノード・HTML ノード）をまとめています。

```js
import { createRSDiagram } from '@sano1023/rs-diagram';
import '@sano1023/rs-diagram/rs-diagram.css';
```

## クイックスタート

```html
<div id="canvas" style="height: 480px"></div>
<div id="palette"></div>
```

```js
import { createRSDiagram } from '@sano1023/rs-diagram';

const diagram = createRSDiagram('#canvas', {
    nodes: [
        { id: 'start',  type: 'rounded', label: '申請',     x: 120, y: 40 },
        { id: 'check',  type: 'diamond', label: '課長承認?', x: 110, y: 160 },
        { id: 'done',   type: 'rect',    label: '発注処理',  x: 120, y: 300 },
    ],
    links: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'done',  label: 'はい' },
        { from: 'check', to: 'start', label: 'いいえ', router: 'orthogonal' },
    ],
    grid: { size: 8, snap: true, show: true },
    palette: '#palette',      // ステンシル一覧をこの要素に描画（D&Dで投入）
    contextMenu: true,        // 右クリックメニュー（複製/削除/最前面へ/最背面へ）
});

// 編集はすべて model 操作（viewは自動追従・undo可能）
diagram.addNode({ id: 'mail', type: 'rect', label: 'メール通知', x: 300, y: 300 });
diagram.updateNode('check', { label: '部長承認?' });
diagram.removeNode('mail');
diagram.select(['start', 'check']);

diagram.on('nodeMove',    (e) => console.log(e.node.id, e.node.x, e.node.y));
diagram.on('linkConnect', (e) => console.log(e.link.from, '→', e.link.to));
diagram.on('modelChange', () => save(diagram.toJSON()));   // 自動保存はこの1行

diagram.undo(); diagram.redo();
diagram.exportSVG();          // 単体表示可能なSVG文字列
diagram.exportPNG();          // PNGダウンロード（Blobも返す）
diagram.destroy();
```

## API

### `createRSDiagram(target, options): Diagram`

| オプション | 型 / 既定値 | 説明 |
|---|---|---|
| `nodes` | `Node[]` | 初期ノード。`{ id?, type?, label?, x, y, width?, height?, style?, ... }` |
| `links` | `Link[]` | 初期リンク。`{ id?, from, to, label?, router?, arrow?, style?, ... }` |
| `grid` | `{ size: 8, snap: true, show: true }` | グリッド表示とスナップ。`type: 'dots' \| 'lines'` で点か方眼かを選べる（省略時はテーマに従う） |
| `guides` | `true` | ドラッグ中の整列ガイドライン（他ノードの端/中心に吸着する赤ガイド） |
| `palette` | selector \| element | ステンシル一覧を描画する要素。D&Dでキャンバスへ投入 |
| `paletteItems` | `[{ type, label, defaults? }]` | パレットの項目（省略時は組み込み6形状） |
| `contextMenu` | `true` | 右クリックメニュー。`false` で無効、配列で項目差し替え |
| `readOnly` | `false` | 読み取り専用ビューア（`nodeClick` 等の閲覧イベントは生きる） |
| `panOnDrag` | `false` | 背景ドラッグでカメラ移動（スペース不要。家系図等の閲覧ビューア向け。ノードのクリック/ドラッグは通常どおり） |
| `theme` | `'light'` | 見た目のテーマ。`'light'` / `'dark'` / `'classic'`、または `{ preset: 'dark', accent: '#e11d48', … }`（プリセット＋個別の上書き）。後述の「テーマ」参照 |
| `detail` | `false` | アイテムをクリックしたときに開く詳細パネル。`true` か設定オブジェクト。後述の「詳細パネル」参照 |
| `nodeDefaults` | `{}` | タイプ別の既定プロパティ。`{ card: { variant: 'vertical', tone: 'tinted' }, '*': { … } }`。データを書き換えずにデザインを一括指定する |
| `controls` | `false` | 拡大・縮小・全体表示のボタンを図の隅に出す。`true` か `{ position: 'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left' }` |
| `wheel` | `'pan'` | ホイールの動作。`'pan'`（ホイールで移動・Ctrl+ホイールでズーム）/ `'zoom'`（ホイールでズーム）/ `'modifier'`（Ctrl+ホイールのときだけズームし、それ以外はページのスクロールに任せる。ページに埋め込むビューア向け）/ `false`（何もしない） |
| `nodeTypes` / `linkTypes` | `[]` | カスタム形状プラグインの登録 |
| `virtualize` | `true` | 仮想化描画（ビューポート外ノード/リンクの `<g>` を DOM から除去）。大規模図で有効 |
| `virtualizeMargin` | `160` | 仮想化の先読み余白（model座標）。画面外に少し広げてパン時の欠けを防ぐ |
| `ariaLabel` | `'ダイアグラムエディタ'` | コンテナの aria-label |

- `id` 省略時は自動採番。`width` / `height` 省略時はタイプの既定値
- ノード・リンクの**未知のプロパティは保持され** `toJSON()` でそのまま返る（アプリ側の付加情報を壊さない）
- 座標は model 座標（ズーム非依存）。`x`/`y` はノード左上

### 組み込みノードタイプ（8種）

| type | 形状 | 既定サイズ |
|---|---|---|
| `rect` | 四角形 | 120×48 |
| `rounded` | 角丸四角形 | 120×48 |
| `ellipse` | 楕円 | 120×56 |
| `diamond` | ひし形（判断） | 140×72 |
| `text` | 枠なしテキスト | 120×32 |
| `image` | 画像（`node.image` にURL/dataURL。ダブルクリックでファイル選択） | 96×72 |
| `stamp` | 絵文字スタンプ（`node.emoji`） | 56×56 |
| `card` | 写真つきカード（`image` / `name` / `title` ほか。後述の「カード」参照） | 224×72（デザインと内容で変わる） |

### 組み込みリンクタイプ

- `router: 'straight'`（既定）— 形状境界から境界への直線
- `router: 'orthogonal'` — 水平垂直の折れ線。`fromAnchor` / `toAnchor`（top/right/bottom/left）で出入りの辺を指定可能
- `router: 'bezier'` — 滑らかな三次ベジェ曲線
- `router: 'avoid'` — 障害物回避の直交配線（間にある他ノードを避けて迂回。疎グリッド上の A*）
- `arrow: 'triangle'（既定） | 'open' | 'none'`、`arrowStart`（始点側の矢印=両矢印）、`style: { stroke, strokeWidth, dash }`
- **端点は座標も指定できる**: `from: { x, y }` / `to: { x, y }`（ノードに依存しない自由な線・矢印）
- **端点はポートも指定できる**: `from: { node: 'id', port: 'out' }`
- **ラベル**: `label` を経路上に表示。`labelT`（0..1 経路上の位置）・`labelDx` / `labelDy`（オフセット。ドラッグで自動設定）

### カード（写真・顔写真つきのアイテム）

`type: 'card'` は、写真・名前・肩書きなどをまとめて見せるノードです。

```js
createRSDiagram('#canvas', {
    nodes: [{
        id: 'yamada', type: 'card', x: 40, y: 40,
        name: '山田 太郎',                // 名前（無ければ label）
        title: '営業部 部長',             // 肩書き・補足（無ければ subtitle）
        image: '/img/yamada.jpg',        // 顔写真・画像の URL / dataURL（無ければイニシャルを表示）
        description: '法人営業を担当。',   // 説明（vertical / cover / profile で表示）
        tags: ['営業', '東京'],           // タグ
        badge: '部長',                   // 右上のバッジ
        status: 'online',                // 状態ドット: online / away / busy / offline（色の指定も可）
        accent: '#0ea5e9',               // アクセント色
        variant: 'horizontal',           // デザイン（下表）
        tone: 'plain',                   // 色づけ: plain / tinted / solid
    }],
});
```

| `variant` | 見た目 | 既定サイズ |
|---|---|---|
| `horizontal`（既定） | 左に丸い写真、右に名前と肩書き | 224×72〜 |
| `vertical` | 上に写真、下に名前・肩書き・説明・タグ（中央寄せ） | 幅 168 |
| `cover` | 上部に横長の画像、下に見出しと説明（商品・拠点・記事向け） | 幅 216 |
| `compact` | 小さな写真と名前だけのピル型 | 高さ 44 |
| `profile` | 色の帯に写真が重なるプロフィールカード | 幅 188 |
| `minimal` | 写真と名前だけ（枠なし） | 幅 108 |

| `tone` | 色づけ |
|---|---|
| `plain`（既定） | 白い面と細い枠。`accent` を指定すると左端に色の線が入る（horizontal） |
| `tinted` | アクセント色を淡く敷く |
| `solid` | アクセント色で塗る（文字色は読みやすい方へ自動で切り替え） |

- 高さは内容（説明・タグの有無）から自動で決まります。`width` / `height` を指定すればその大きさで描き、収まらない文字は「…」で省略して、ホバーで全文を表示します
- 写真が無い・読み込めないときは、名前から作ったイニシャル（`initials` で指定も可）を色つきの丸で表示します。`avatarShape: 'circle' | 'rounded' | 'square'`・`avatarColor`・`icon`（絵文字や1文字）・`avatar: false`（写真欄なし）も使えます
- 編集モードではダブルクリックで名前をその場編集できます
- 試作用の人物イラストが必要なら `sampleAvatar('山田 太郎', { sex: 'M' })` が使えます（名前から決まる dataURL を返す）

### 詳細パネル（クリックでモーダル / ドロワー）

`detail: true` を付けると、アイテムをクリックしたときに詳細パネルが開きます。表示する内容はノードのデータから組み立てます。

```js
const diagram = createRSDiagram('#canvas', {
    readOnly: true,                 // 閲覧モード。編集モードでもクリックで開くなら detail: { inEditMode: true }
    detail: true,                   // または { mode: 'drawer', … }
    nodes: [{
        id: 'yamada', type: 'card', x: 40, y: 40,
        name: '山田 太郎', title: '営業部 部長', image: '/img/yamada.jpg',
        url: '/members/yamada',     // 主ボタン（「開く」）のリンク先
        detail: {
            description: '法人営業を担当。2015年入社。',
            fields: { 部署: '営業部', 内線: '1234', メール: 'yamada@example.com' },   // URL・メールは自動でリンク
            links: [{ label: '予定を見る', url: '/calendar/yamada' }],               // 追加のリンクボタン
        },
    }],
});

diagram.on('detailOpen', (e) => console.log('開いた', e.node.id));
diagram.openDetail('yamada');       // プログラムから開く
diagram.closeDetail();
```

| `detail` の設定 | 既定値 | 説明 |
|---|---|---|
| `mode` | `'modal'` | `'modal'`（画面中央のモーダル）/ `'drawer'`（図の右側に出るパネル。開いたまま別のアイテムを選ぶと中身だけ入れ替わる） |
| `trigger` | `'click'` | `'click'` / `'dblclick'` / `'manual'`（`openDetail()` を呼んだときだけ） |
| `inEditMode` | `false` | 編集モード（`readOnly` でない）でもクリックで開く。既定では編集モードのクリックは選択に使い、右クリックメニューの「詳細を表示」から開く |
| `filter` | — | `(node) => boolean`。開く対象を自分で決める（既定は「見せる内容のあるノードだけ」） |
| `width` | — | パネルの幅（数値は px、文字列は CSS の値） |
| `className` | `''` | パネルに付けるクラス（CSS での作り込み用） |
| `labels` | `{ open: '開く', close: '閉じる' }` | ボタンの文言 |
| `closeOnBackdrop` / `closeOnEsc` | `true` | 背景のクリック・Esc で閉じる |
| `fields` / `links` | — | `(node) => …`。項目・リンクの作り方をまとめて指定する（ノードごとに `detail` を書かずに済む） |
| `header` / `body` / `footer` / `render` | — | 中身の差し替え（次の「デザインのカスタマイズ」） |
| `container` | `document.body` | モーダルを入れる要素 |
| `allowHtml` | `false` | `node.detail.html`（信頼できる HTML 文字列）を本文に表示する |

- 表示する内容は **`node.detail` → ノードタイプの `detail(node)` → ノード直下の同名プロパティ** の順で探します。使う項目は `name`（無ければ `label`）/ `title` / `description` / `image` / `cover`（上部の横長画像）/ `tags` / `accent` / `fields` / `links` / `url`
- `fields` は `{ ラベル: 値 }`・`[[ラベル, 値]]`・`[{ label, value, href?, link? }]` のどれでも書けます（`link: false` で自動リンクを止める）
- `links` は `[{ label, url, target?, primary?, download? }]`。外部サイト（`http(s)://`）は新しいタブで開き、`rel="noopener noreferrer"` が付きます
- ラベルだけの図形のように見せる内容が無いノードと、`detail: false` を付けたノードは開きません
- **安全性**: ノードのデータは文字として表示し、HTML としては解釈しません。`javascript:` などスクリプトになり得る URL は、リンクにも画像にも使いません
- キーボード: Esc で閉じる・Tab はパネルの中を巡回・閉じるとフォーカスが元の位置へ戻ります

### デザインのカスタマイズ

アイテムと詳細パネルの見た目は、利用側で段階的に差し替えられます。軽い方法から順に並べます。

**アイテム（ノード）**

| 方法 | 向いている場面 |
|---|---|
| ① `nodeDefaults` | 組み込みのデザイン・色づけ・色をまとめて選ぶ |
| ② `defineCardVariant` | カードの配置を自分で決める（データの持ち方は `card` のまま） |
| ③ `defineNodeType` + `cardKit` | 独自のノードを SVG の部品で描く（書き出しにもそのまま出る） |
| ④ `defineHtmlNode` | HTML と CSS で描く（既存のデザインシステムをそのまま使える） |

```js
import { createRSDiagram, defineCardVariant, defineCardType, defineNodeType, defineHtmlNode, cardKit } from '@sano1023/rs-diagram';

// ① データはそのまま、タイプ別の既定値でデザインを一括指定（保存データには書き込まない）
const diagram = createRSDiagram('#canvas', {
    nodes,
    nodeDefaults: { card: { variant: 'vertical', tone: 'tinted', accent: '#16a34a' } },
});
diagram.setNodeDefaults({ card: { variant: 'profile' } }, { resize: true });   // あとから切り替え

// ② カードの独自デザイン: { type: 'card', variant: 'ticket' } で使える
defineCardVariant('ticket', {
    size: (P) => ({ width: 220, height: 84 }),
    draw(ctx, P, T) {               // P = カードの項目（name / title / image …）、T = 色づけ（tone）を解決した色
        cardKit.toneSurface(ctx, T, { radius: 10 });                // 色づけを反映した、影つきの面
        cardKit.avatar(ctx, { x: 14, y: 20, size: 44, image: P.image, name: P.name, shape: 'rounded' });
        cardKit.text(ctx, P.name, { x: 70, y: 33, size: 14, weight: 700, color: T.text, maxWidth: ctx.width - 84 });
        cardKit.text(ctx, P.title, { x: 70, y: 53, size: 12, color: T.muted, maxWidth: ctx.width - 84 });
    },
});

// 自分のデータ形式をカードの項目へ読み替える専用タイプ（既定のデザインも決められる）
const member = defineCardType({
    name: 'member',
    base: { variant: 'vertical', tone: 'tinted' },
    map: (node) => ({ name: node.fullName, title: node.role, image: node.photoUrl }),
});

// ③ 独自ノードを部品で描く
const kpi = defineNodeType({
    name: 'kpi', defaults: { width: 200, height: 100 }, labelPosition: 'none',
    draw(ctx) {
        cardKit.surface(ctx, { radius: 16 });                       // 影つきの面
        cardKit.text(ctx, ctx.node.value, { x: 16, y: 58, size: 26, weight: 700, maxWidth: ctx.width - 32 });
        cardKit.badge(ctx, ctx.node.delta, { right: ctx.width - 14, y: 24 });
    },
});

// ④ HTML と CSS で描く（データは必ず escape() を通す）
const service = defineHtmlNode({
    name: 'service', defaults: { width: 240, height: 96 },
    interactive: true,               // 中のリンクやボタンをそのまま操作できるようにする
    render: (node, { escape }) => `
        <div class="svc">
            <img src="${escape(node.image)}" alt="">
            <b>${escape(node.name)}</b>
            <button type="button" data-open>詳細</button>
        </div>`,
});

createRSDiagram('#canvas2', { nodeTypes: [member, kpi, service], nodes: [/* … */] });
```

- `cardKit` の部品: `surface`（影つきの面）/ `toneSurface`（色づけを反映した面）/ `text`・`lines`（省略・折り返しつきの文字。`y` は文字の中心）/ `avatar`（写真またはイニシャル）/ `badge` / `chips`（タグ）/ `accentBar` / `shadow`
- HTML ノードは SVG の `foreignObject` に入ります。移動・選択・接続・ズームは通常のノードと同じです。**画像として書き出すときはページの CSS が効かない**ため、書き出しの見た目が大切なら ③ を選ぶか、インラインスタイルで書いてください

**詳細パネル**

| 方法 | 内容 |
|---|---|
| ① CSS 変数 | 色・角の丸み・幅を変える |
| ② `className` | クラスを付けて、パネルの各部を CSS で作り込む |
| ③ `header` / `body` / `footer` | 一部分だけを自作する（残りは既定の表示） |
| ④ `render` | 中身をすべて自作する |

```css
/* ① 図の要素（または上位の要素）に指定すれば、その図のパネルへ引き継がれる */
#canvas {
    --rsd-detail-bg: #fffdf7;
    --rsd-detail-text: #3b2f2f;
    --rsd-detail-muted: #8a7968;
    --rsd-detail-border: #eadfcd;
    --rsd-detail-accent: #b45309;        /* 主ボタン・リンク・タグの色 */
    --rsd-detail-accent-text: #ffffff;
    --rsd-detail-radius: 20px;
    --rsd-detail-width: 520px;
    --rsd-detail-backdrop: rgba(60, 40, 20, 0.45);
    --rsd-detail-shadow: 0 24px 60px rgba(60, 40, 20, 0.3);
}
/* ② detail: { className: 'my-detail' } を付けて各部を調整する */
.my-detail .rsd-detail-name { font-family: serif; letter-spacing: 0.04em; }
.my-detail .rsd-detail-link--primary { border-radius: 999px; }
```

```js
createRSDiagram('#canvas', {
    nodes,
    readOnly: true,
    detail: {
        className: 'my-detail',
        // ③ フッターだけ自作（要素か HTML 文字列を返す。false を返すとその部分を出さない）
        footer: (node, { escape, close }) => {
            const button = document.createElement('button');
            button.textContent = `${node.name} さんに連絡`;
            button.onclick = () => { startChat(node.id); close(); };
            return button;
        },
        // ④ 全面的に自作する場合（null を返したノードは既定の表示になる）
        // render: (node, { escape, data, close }) => `<article><h3>${escape(node.name)}</h3>…</article>`,
    },
});
```

- 差し替え用の関数は `(node, ctx)` を受け取ります。`ctx` は `{ diagram, node, data, panel, close(), escape(), defaultSection(part) }`。`data` は表示用に整理済みの内容（`name` / `title` / `description` / `image` / `tags` / `fields` / `links` …）、`defaultSection('header' | 'body' | 'footer')` は既定の要素を返すので、既定の表示に少し足すだけの差し替えもできます
- HTML 文字列を返すときは、ノードのデータを必ず `escape()` に通してください
- 主なクラス: `.rsd-detail-panel` / `.rsd-detail-header` / `.rsd-detail-avatar` / `.rsd-detail-name` / `.rsd-detail-title` / `.rsd-detail-tag` / `.rsd-detail-desc` / `.rsd-detail-field` / `.rsd-detail-footer` / `.rsd-detail-link` / `.rsd-detail-close`

### 業務テンプレート

`createRSDiagram(el, { template, data })` で定番図が完成します（`data` 省略時はサンプル）。

| template | 内容 | 専用ノードタイプ | 既定レイアウト |
|---|---|---|---|
| `orgchart` | 組織図（写真＋氏名＋役職のカード） | `org-person` | tree |
| `approval` | 稟議/承認フロー | rounded/rect/diamond | layered |
| `er` | ER図（テーブル＋カラム） | `er-table` | grid |
| `network` | ネットワーク構成図 | `net-device`（cloud/router/switch/server/pc） | tree |
| `seating` | 座席表 | `seat` | 明示配置 |
| `familytree` | 家系図（本人視点アワーグラス） | `family-person` / `family-union` | build内で確定 |

**orgchart** の `data` は `{ people, variant?, tone? }`。人物は `{ id, name, title?, parent?, image?, accent?, badge?, url?, detail?, … }` で、`parent` をたどって線を引きます。`variant` / `tone` でカードのデザインをまとめて指定できます（人物ごとの指定が優先）。`detail: true` を付ければ、人物をクリックして詳細パネルを開けます。

**familytree** の `data` は `{ ego, people, scope? }`。人物は `{ id, name, sex ('M'/'F'), born?, died?, father?, mother?, spouse?, image?, url? }` で、夫婦は `father`/`mother` の組と `spouse` から自動導出されます。`ego` 視点から辿れる親族だけが描かれ（直系祖先＋兄弟姉妹＋子孫＋配偶者）、`ego` を替えて `buildFamilyTree({ people, ego })` → `fromJSON` すれば視点を切り替えられます。

- `image`: 顔写真のURL / dataURL。カード左に円形で表示
- `url`: クリック先。カードのカーソルが pointer になる。`detail: true` なら詳細パネルの主ボタンになる。自分で遷移させるなら `nodeClick` を拾う（下記）
- `variant` / `tone`（`data` 側）: 人物カードのデザイン。カードの大きさに合わせて配置し直す
- 上記以外の未知のプロパティもノードにそのまま保持される
- `scope: 'all'`: ego で刈り込まず**全員を配置**する（親を持たない人を根に系統樹の森として並べ、ego はハイライトのみ。嫁ぎ先が別の木の場合は長距離リンクでつながる）。大きな家系を丸ごと探索する用途は `'all'` ＋ `centerOnNode(ego)` ＋ `panOnDrag` の組み合わせが向く

サイトへの埋め込み（**本人固定**・写真・クリックでプロフィールへ・背景ドラッグで移動）は `demo/familytree-embed.html` がコピペ用の実例です:

```js
const built = buildFamilyTree({ people, ego: 'me' });   // ego は固定
const diagram = createRSDiagram('#canvas', {
    nodes: built.nodes, links: built.links,
    nodeTypes: [familyPerson, familyUnion],
    readOnly: true,
    panOnDrag: true,   // 背景ドラッグでカメラ移動
});
diagram.centerOnNode('me', { scale: 0.9 });   // 本人中心・読めるサイズで開始（大家系向け。小家系なら zoomToFit() でも）
diagram.on('nodeClick', (e) => { if (e.node.url) window.open(e.node.url, '_blank'); });
```

### Diagram メソッド

| メソッド | 説明 |
|---|---|
| `addNode(node)` / `updateNode(id, props)` / `removeNode(id)` | ノード編集（すべてundo可能。削除はリンクも連鎖削除） |
| `addLink(link)` / `updateLink(id, props)` / `removeLink(id)` | リンク編集 |
| `select(ids)` / `getSelection()` | 選択の変更・取得 |
| `deleteSelection()` / `duplicateSelection()` | 選択の削除・オフセット付き複製（Ctrl+D相当） |
| `bringToFront()` / `sendToBack()` | 選択ノードのz順変更 |
| `undo()` / `redo()` / `canUndo` / `canRedo` | コマンド履歴 |
| `toJSON()` / `fromJSON(json)` | JSON入出力（ラウンドトリップ保証） |
| `exportJSON({download, filename})` / `importJSONFile(file)` | JSON文字列/ファイルでの書き出し・読み込み |
| `loadFrom(url, fetchOptions)` / `saveTo(url, {method, headers})` | fetchでAPIからの読み込み・APIへの送信 |
| `selectLinks(ids)` / `getLinkSelection()` | リンクの選択 |
| `setView({x, y, scale})` / `getView()` / `resetView()` / `zoomToFit({ padding?, maxScale? })` | パン/ズーム |
| `zoomBy(factor, point?)` | 現在の倍率に掛けてズームする（20%〜400%）。`point` 省略時は表示の中心が基準 |
| `setTheme(theme)` / `getTheme()` | テーマの切り替え（プリセット名 / `{ preset, ...上書き }`）・現在のテーマ値の取得 |
| `openDetail(id)` / `closeDetail()` / `setDetail(options)` | 詳細パネルを開く・閉じる・設定を差し替える |
| `setNodeDefaults(defaults, { resize? })` | タイプ別の既定プロパティを差し替える（デザインの一括切り替え）。`resize: true` で大きさも新しい既定に合わせる |
| `centerOnNode(id, { scale? })` | 指定ノードを画面中央に置く（家系図の「本人フォーカス」等。scale 省略時は現在の倍率を維持） |
| `setDrawMode({arrow, arrowStart, router})` / `getDrawMode()` | 線描画モード（キャンバスドラッグで線を引く。router で bezier/avoid も可） |
| `layout(name, opts)` | 自動レイアウト（`'tree'`/`'layered'`/`'grid'`/`'radial'`・undo可） |
| `group(ids)` / `ungroup(id)` / `toggleCollapse(id)` | グループ化・解除・折りたたみ |
| `addLane(lane)` / `updateLane(id, props)` / `removeLane(id)` / `selectLane(id)` | スイムレーン編集 |
| `laneOf(nodeId)` / `nodesInLane(lane)` | レーン所属判定・レーン内ノード取得 |
| `exportSVG()` | 単体表示可能なSVG文字列を返す |
| `exportPNG({ scale, download, filename, inlineImages })` | PNG Blob を生成（既定でダウンロードも実行）。写真などの外部画像は取り込んでから描く（`inlineImages: false` で無効。取り込めない画像はイニシャル表示になる） |
| `setReadOnly(v)` | 読み取り専用の切り替え |
| `setVirtualize(on)` | 仮想化描画のON/OFF切り替え（大規模図の性能検証・比較用） |
| `getRenderStats()` | 描画統計 `{ virtualize, renderedNodes, renderedLinks, totalNodes, totalLinks }`（DOMにある `<g>` 数＝可視域） |
| `getLastOps()` | 直近コマンドが生成した op 列 `{ type, payload }[]`（コラボ同期の差分） |
| `on(event, cb)` / `off(event, cb)` | イベント購読 |
| `destroy()` | 破棄 |

### イベント

`nodeClick` / `nodeDblClick` / `detailOpen` / `detailClose` / `themeChange` / `nodeAdd` / `nodeRemove` / `nodeMove` / `nodeResize` / `linkAdd` / `linkConnect` / `linkRemove` / `linkDraw` / `imageSet` / `selectionChange` / `modelChange` / `viewChange` / `drawModeChange` / `layout` / `groupCollapse` / `laneAdd` / `laneMove` / `laneResize` / `laneRemove` / `op`

- **`detailOpen`** `{ node, element }` / **`detailClose`** `{ node, id }`（v0.7）: 詳細パネルの開閉。`element` はパネルの要素
- **`themeChange`** `{ theme }`（v0.7）: `setTheme()` でテーマが変わった
- **`op`**（v0.4・コラボ向け変更イベントストリーム）: すべての編集を op 粒度 `{ type, payload }` で1つずつ発火する。`addNode` / `removeNode` / `addLink` / `removeLink` / `updateNode` / `updateLink` / `updateLane` / `reorder` / `addLane` / `removeLane` 等。**undo/redo では逆操作の op が流れる**ので、そのままサーバ同期の差分に使える（同期はアプリ側の責務）
- **`modelChange`** は1コマンドにつき1回発火し、`{ type, direction, ops }` を渡す（`ops` がそのコマンドの op 列）。`diagram.on('modelChange', e => save(diagram.toJSON()))` の自動保存はこれまで通り動く

### キーボード操作

Tab / Shift+Tab（ノード巡回選択）/ 矢印キー（選択ノードを移動・Shiftで大きく）/ Enter（単一選択ノードのラベル編集）/ Delete（削除・リンク/レーンにも効く）/ Ctrl+D（複製）/ Ctrl+G・Ctrl+Shift+G（グループ化/解除）/ Ctrl+Z（undo）/ Ctrl+Y・Ctrl+Shift+Z（redo）/ Escape（選択・描画モード解除）/ スペース+ドラッグ（パン）/ Ctrl+ホイール（ズーム）

### カスタム形状 — `defineNodeType(def)` / `defineLinkType(def)`

組み込み形状もすべてこのAPIで実装されています。

```js
import { defineNodeType, defineLinkType, createRSDiagram } from '@sano1023/rs-diagram';

const server = defineNodeType({
    name: 'server',
    defaults: { width: 96, height: 72 },
    anchors: ['top', 'bottom', 'left', 'right'],   // 省略時はこの4点
    draw({ renderer, group, width, height, style }) {
        // Renderer 抽象（rect/circle/path/text/…）だけで描く
        renderer.rect({ x: 0, y: 0, width, height, rx: 6, fill: style.fill, stroke: style.stroke, 'stroke-width': style.strokeWidth }, group);
        renderer.line({ x1: 0, y1: 16, x2: width, y2: 16, stroke: style.stroke }, group);
    },
});

const dashed = defineLinkType({
    name: 'dashed',
    route({ source, target }) { /* 純粋関数: 経路点の配列を返す */ },
    defaults: { dash: '6 4', arrow: 'triangle' },
});

createRSDiagram('#el', { nodeTypes: [server], linkTypes: [dashed], nodes: [{ type: 'server', x: 40, y: 40 }] });
```

### エコシステム連携（v0.5・opt-in）

同リポジトリの `rs-chart` / `rs-image` と相互運用できます。rs-diagram は連携先を **import しません**。生成関数を「注入」で受け取るので**依存ゼロのまま**で、**連携先が未ロードでも図は壊れません**（自動フォールバック）。

**rs-chart 内包ノード** — `defineNodeType` の draw 内で `createRSChart` を呼ぶだけで「図の中の小型チャート」が実現できます。

```js
import { createRSDiagram, defineChartNode } from '@sano1023/rs-diagram';
import { createRSChart } from '@sano1023/rs-chart';   // ← アプリ側で import して注入

const chartNode = defineChartNode({ createRSChart, defaults: { width: 250, height: 170 } });

const diagram = createRSDiagram('#el', {
    nodeTypes: [chartNode],
    nodes: [{
        id: 'sales', type: 'chart', x: 40, y: 40, chartTitle: '月次売上',
        chart: { type: 'column', series: [{ name: '売上', data: [120, 200, 150] }], xAxis: { categories: ['1月', '2月', '3月'] } },
    }],
});

// データ更新で図中のチャートが追従（undo 可）
diagram.updateNode('sales', { chart: { ...diagram.getNode('sales').chart, series: [{ data: [120, 200, 150, 210] }] } });
```

- チャートは SVG の `foreignObject` に埋め込まれ、ノードのドラッグ/選択/ズームに自動追従します
- `createRSChart` を渡さない（未ロード）場合は純SVGの簡易バー（サムネイル）へフォールバックします
- 内包チャートはノードの再構築時・削除時・`diagram.destroy()` 時に確実に `destroy()` されます

**画像ノードの rs-image 編集** — `makeRSImagePicker` を `imagePicker` に渡すと、**画像ノードのダブルクリックで rs-image エディタがモーダル起動**し、編集結果を dataURL でノードへ書き戻します。

```js
import { createRSDiagram, makeRSImagePicker } from '@sano1023/rs-diagram';
import { createRSImageEditor } from '@sano1023/rs-image';   // ← 注入

createRSDiagram('#el', {
    nodes: [{ id: 'pic', type: 'image', x: 40, y: 40, image: '...' }],
    imagePicker: makeRSImagePicker({ createRSImageEditor }),   // 未指定 or 未ロード時は既定のファイル選択
});
```

| ヘルパー | 説明 |
|---|---|
| `defineChartNode({ createRSChart, name?, defaults?, chartDefaults? })` | rs-chart 内包ノードのタイプ定義を返す。`name` 既定 `'chart'`。ノードは `{ type, chart, chartTitle? }` |
| `makeRSImagePicker({ createRSImageEditor, editorOptions?, title? })` | `options.imagePicker` 用の関数を返す。未注入時はファイル選択にフォールバック |
| `chartFallbackBars` / `firstSeriesValues` / `chartOptionsFor` / `resolveImageEditFlow` | 連携の純粋関数（node 単体テスト可能） |

### テーマ

`theme` で全体の見た目を切り替えます。プリセットは `'light'`（既定）/ `'dark'` / `'classic'`（v0.6 までの配色: 濃い枠線・方眼・直角の線・影なし）です。

```js
const diagram = createRSDiagram('#canvas', { theme: 'dark', nodes, links });
diagram.setTheme('light');                                           // あとから切り替え
diagram.setTheme({ preset: 'dark', accent: '#e11d48', nodeRadius: 16 });   // プリセット＋個別の上書き
diagram.getTheme();                                                  // 現在の値 { bg, nodeFill, accent, … }
```

値はすべて CSS カスタムプロパティ（`--rsd-*`）なので、CSS だけでも差し替えられます。独自の名前を `theme: 'brand'` のように渡すと `.rsd-theme-brand` クラスが付くので、そこに値を書けば独自テーマになります。

```css
.rsd-theme-brand {
    --rsd-bg: #fbf7f0;              /* 背景 */
    --rsd-grid: #e6dccb;            /* グリッド（--rsd-grid-type: dots | lines | none） */
    --rsd-node-fill: #ffffff;       /* ノードの面 */
    --rsd-node-stroke: #d9cbb3;     /* ノードの枠 */
    --rsd-text: #3b2f2f;            /* 文字 */
    --rsd-muted: #8a7968;           /* 補足の文字 */
    --rsd-link: #a08c74;            /* 線 */
    --rsd-accent: #b45309;          /* アクセント（カードの色づけ・バッジ） */
    --rsd-selection: #b45309;       /* 選択の枠 */
    --rsd-shadow-opacity: 0.08;     /* 影の濃さ（0 で影なし） */
    --rsd-node-radius: 12;          /* カードの角の丸み */
    --rsd-shape-radius: 8;          /* 四角形の角の丸み */
    --rsd-link-radius: 8;           /* 折れ線の角の丸み（0 で直角） */
    --rsd-link-width: 1.5;          /* 線の太さ */
    --rsd-font: "Noto Sans JP", sans-serif;
}
```

- 色は SVG の属性として書き込むので、`exportSVG()` / `exportPNG()` の結果にもテーマがそのまま反映されます
- ノードごとの色は従来どおり `style: { fill, stroke, textColor }` で指定できます（塗り色に合わせて文字色は自動で読みやすい方になります）
- テーマを切り替えると `themeChange` イベントが発火します

## 仕組み

- **model が唯一の真実**: `{ nodes, links }` への操作はすべてコマンド（apply/revert を持つ差分オブジェクト）として適用され、view は model から再描画される。これにより undo/redo が全操作で自動的に成立する
- **純粋関数層**: スナップ・アンカー・境界交点・整列ガイド（`geometry.js`）と直線・直交ルーティング（`routing.js`）はDOM非依存の純粋関数で、node 単体でテストできる
- **Renderer 抽象**: 描画は SVGRenderer の背後にあり、形状プラグインは Renderer だけに依存する（rs-chart と同思想）
- **ズーム/パン設計**: 最上位 `<g transform>` 1枚で行う設計（v0.1 は恒等変換）。model 座標系は不変で、JSONやエクスポートにビューポートが混入しない

## ロードマップ（REQUIREMENTS.md 参照）

- v0.2: ズーム/パン / 自由な線・矢印 / 画像 / スタイルバー / 入出力 / スタンプ / ラベル編集（実装済み）
- v0.3: bezier・障害物回避ルーティング / ポート / リンクラベル・再接続 / グループ化・折りたたみ / キーボード一式 / 自動レイアウト（tree/layered/grid/radial）/ 日本語業務テンプレ（組織図・稟議フロー・ER図・ネットワーク図・座席表）/ スイムレーン（実装済み）
- v0.4: 仮想化描画（1,000ノードでパン/ズーム60fps）/ 差分描画 / 変更イベントストリーム（実装済み）
- v0.5: rs-chart 内包ノード / 画像ノードの rs-image 編集（エコシステム連携・実装済み）
- v0.6: 家系図テンプレート（本人視点アワーグラス配置・視点切替・実装済み）
- v0.7: デザイン刷新（テーマ light / dark / classic）/ 写真つきカード（6デザイン×3色づけ）/ 詳細パネル（モーダル・ドロワー）/ デザインのカスタマイズ API / HTML ノード / 表示コントロール（実装済み）

## 検証

- 幾何計算・ルーティング・自動レイアウト・グループ・ポート・**仮想化/差分描画・変更イベントストリーム・エコシステム連携・家系図（夫婦導出/世代/アワーグラス配置/視点切替）の純粋関数**と、**テーマ・カード・詳細パネル・テンプレートの見た目・書き出し（jsdom 上での DOM 検査を含む）**の node 単体テスト（`test/*.test.mjs`、127項目）
- ヘッドレスChromiumでの受け入れテスト:
  - v0.1（13項目）: 初期描画のSVG構造 / D&D後の座標一致 / グリッドスナップ / リサイズとリンク追従 / パレットD&D / アンカー接続 / 直交経路 / 矩形選択と一括削除 / undo・redo / JSONラウンドトリップ / 複製 / エクスポート / readOnly
  - v0.2（15項目）: パン/ズーム / 自由な線・矢印 / リンク選択・再接続 / スタイルバー / 画像 / スタンプ / ラベル編集 / 入出力
  - v0.3（11項目）: テンプレ生成 / 4種の自動レイアウト（重なり解消）/ bezier / 障害物回避 / ポート接続 / リンクラベルのドラッグ / 端点再接続 / グループ移動・折りたたみ / スイムレーン / キーボード操作
  - v0.4（8項目）: 1,000ノードの仮想化（可視域のみ描画）/ 仮想化ON/OFFの可逆性 / パンでの入退場（model不変）/ 仮想化下の選択・ドラッグ・リンク追従 / リンク仮想化と選択復元 / パン中央値<16.7ms かつ 仮想化ON>OFF / op粒度の変更イベントと undo/redo 両立 / コンソールエラー0
  - v0.5（7項目）: rs-chart 内包ノードの図中描画（foreignObject に rs-chart 実体）/ データ更新でチャート追従 / 画像ノードのダブルクリックで rs-image 編集起動 / 適用で dataURL 書き戻し / 連携先未ロード時フォールバック（chart=簡易バー・image=ファイル選択）/ チャートノードのドラッグ追従（相互運用維持）/ コンソールエラー0
  - v0.7: デザインギャラリー（6デザイン×3色づけ・テーマ3種）/ クリックで詳細パネル（モーダル・ドロワー・開いたままの入れ替え）/ Esc・Tab の巡回・フォーカスの復帰 / モーダルの中身の差し替えと CSS 変数での配色変更 / `cardKit` の独自ノード・HTML ノード（中のボタンとリンクの操作・ドラッグ移動）/ 既存デモ（編集・テンプレート5種・家系図2種・連携）の表示と操作 / 写真つきの図・HTML を埋め込んだ図の SVG・PNG 書き出し / 写真つきカード1,000件の描画とパン / コンソールエラー0

## ライセンス

無償（商用可）。改変・再配布不可。詳細は [LICENSE.txt](./LICENSE.txt) を参照してください。
