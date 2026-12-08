/** プリセット名からテーマ全体（既定値に重ねた結果）を返す。未知の名前は light */
export function presetTheme(name: any): any;
/**
 * options.theme を { preset, overrides } に正規化する。
 *   'dark'                          → { preset: 'dark', overrides: {} }
 *   'brand'（独自テーマ）           → { preset: 'brand', overrides: {} }  ※ 値は CSS の .rsd-theme-brand で定義する
 *   { preset: 'dark', accent: … }   → { preset: 'dark', overrides: { accent: … } }
 *   { accent: … }                   → { preset: null, overrides: { accent: … } }
 */
export function normalizeThemeOption(theme: any): {
    preset: string | null;
    overrides: {};
};
/** CSS変数の文字列値をテーマ値へ（数値キーは parseFloat。解釈できなければ undefined） */
export function coerceThemeValue(key: any, raw: any): string | number | undefined;
/** '#rgb' '#rrggbb' '#rrggbbaa' 'rgb()' 'rgba()' を { r, g, b, a } へ。解釈できなければ null */
export function parseColor(input: any): {
    r: number;
    g: number;
    b: number;
    a: number;
} | null;
/** { r, g, b } → '#rrggbb' */
export function toHex(c: any): string;
/** a と b を t（0=a, 1=b）で混ぜた '#rrggbb'。どちらかが解釈できなければ null */
export function mixColor(a: any, b: any, t: any): string | null;
/** 相対輝度（WCAG）。解釈できなければ null */
export function luminance(color: any): number | null;
/** 背景色の上で読みやすい文字色（濃色 or 白）。背景が解釈できなければ light を返す */
export function readableText(bg: any, dark?: string, light?: string): string;
/** 文字列の安定ハッシュ（FNV-1a 32bit） */
export function hashString(str: any): number;
/** 名前などの種から決定的にアバター配色を選ぶ（同じ人は常に同じ色） */
export function avatarColor(seed: any): {
    bg: string;
    fg: string;
};
/**
 * アクセント色から { bg, fg } を作る（イニシャルアバター・プレースホルダ用）。
 * 解釈できる色なら「淡い面＋濃い文字」、できなければ色そのものを面に使う。
 */
export function tintPair(color: any): {
    bg: any;
    fg: string;
};
export namespace FALLBACK_THEME {
    export let bg: string;
    export let grid: string;
    export let gridStrong: string;
    export let gridType: string;
    export let nodeFill: string;
    export let nodeStroke: string;
    export let text: string;
    export let muted: string;
    export let subtle: string;
    export let link: string;
    export let selection: string;
    export let accent: string;
    export let guide: string;
    export let anchor: string;
    export let handle: string;
    export let shadow: string;
    export let shadowOpacity: number;
    export { FONT as fontFamily };
    export let fontSize: number;
    export let nodeStrokeWidth: number;
    export let nodeRadius: number;
    export let shapeRadius: number;
    export let linkWidth: number;
    export let linkRadius: number;
}
export namespace THEME_PRESETS {
    let light: {};
    namespace dark {
        let bg_1: string;
        export { bg_1 as bg };
        let grid_1: string;
        export { grid_1 as grid };
        let gridStrong_1: string;
        export { gridStrong_1 as gridStrong };
        let nodeFill_1: string;
        export { nodeFill_1 as nodeFill };
        let nodeStroke_1: string;
        export { nodeStroke_1 as nodeStroke };
        let text_1: string;
        export { text_1 as text };
        let muted_1: string;
        export { muted_1 as muted };
        let subtle_1: string;
        export { subtle_1 as subtle };
        let link_1: string;
        export { link_1 as link };
        let selection_1: string;
        export { selection_1 as selection };
        let accent_1: string;
        export { accent_1 as accent };
        let guide_1: string;
        export { guide_1 as guide };
        let anchor_1: string;
        export { anchor_1 as anchor };
        let handle_1: string;
        export { handle_1 as handle };
        let shadow_1: string;
        export { shadow_1 as shadow };
        let shadowOpacity_1: number;
        export { shadowOpacity_1 as shadowOpacity };
    }
    namespace classic {
        let bg_2: string;
        export { bg_2 as bg };
        let grid_2: string;
        export { grid_2 as grid };
        let gridStrong_2: string;
        export { gridStrong_2 as gridStrong };
        let gridType_1: string;
        export { gridType_1 as gridType };
        let nodeStroke_2: string;
        export { nodeStroke_2 as nodeStroke };
        let link_2: string;
        export { link_2 as link };
        let selection_2: string;
        export { selection_2 as selection };
        let accent_2: string;
        export { accent_2 as accent };
        let guide_2: string;
        export { guide_2 as guide };
        let anchor_2: string;
        export { anchor_2 as anchor };
        let shadowOpacity_2: number;
        export { shadowOpacity_2 as shadowOpacity };
        let nodeStrokeWidth_1: number;
        export { nodeStrokeWidth_1 as nodeStrokeWidth };
        let nodeRadius_1: number;
        export { nodeRadius_1 as nodeRadius };
        let shapeRadius_1: number;
        export { shapeRadius_1 as shapeRadius };
        let linkRadius_1: number;
        export { linkRadius_1 as linkRadius };
    }
}
export const THEME_NAMES: string[];
export namespace THEME_VARS {
    let bg_3: string;
    export { bg_3 as bg };
    let grid_3: string;
    export { grid_3 as grid };
    let gridStrong_3: string;
    export { gridStrong_3 as gridStrong };
    let gridType_2: string;
    export { gridType_2 as gridType };
    let nodeFill_2: string;
    export { nodeFill_2 as nodeFill };
    let nodeStroke_3: string;
    export { nodeStroke_3 as nodeStroke };
    let text_2: string;
    export { text_2 as text };
    let muted_2: string;
    export { muted_2 as muted };
    let subtle_2: string;
    export { subtle_2 as subtle };
    let link_3: string;
    export { link_3 as link };
    let selection_3: string;
    export { selection_3 as selection };
    let accent_3: string;
    export { accent_3 as accent };
    let guide_3: string;
    export { guide_3 as guide };
    let anchor_3: string;
    export { anchor_3 as anchor };
    let handle_2: string;
    export { handle_2 as handle };
    let shadow_2: string;
    export { shadow_2 as shadow };
    let shadowOpacity_3: string;
    export { shadowOpacity_3 as shadowOpacity };
    export let fontFamily: string;
    let fontSize_1: string;
    export { fontSize_1 as fontSize };
    let nodeStrokeWidth_2: string;
    export { nodeStrokeWidth_2 as nodeStrokeWidth };
    let nodeRadius_2: string;
    export { nodeRadius_2 as nodeRadius };
    let shapeRadius_2: string;
    export { shapeRadius_2 as shapeRadius };
    let linkWidth_1: string;
    export { linkWidth_1 as linkWidth };
    let linkRadius_2: string;
    export { linkRadius_2 as linkRadius };
}
/** 数値として扱うテーマキー（CSS変数は "13" / "13px" のどちらでもよい） */
export const NUMERIC_THEME_KEYS: Set<string>;
/** イニシャルアバターの配色（淡い面色 bg と濃い文字色 fg の組） */
export const AVATAR_COLORS: {
    bg: string;
    fg: string;
}[];
/**
 * rs-diagram テーマ（純粋関数層）
 *
 * - 既定テーマ（light）とプリセット（dark / classic）の値
 * - CSSカスタムプロパティ（--rsd-*）との対応表
 * - 色ユーティリティ（解析・混色・可読色）とアバター用の配色
 *
 * DOM に依存しない（node 単体でテストできる）。実際の解決は diagram.resolveTheme() が
 * 「既定値 → プリセット → CSS変数」の順に重ねて行う。CSSファイル（rs-diagram.css）の
 * `.rsd` / `.rsd-theme-*` ブロックはここの値と一致させること（test/theme.test.mjs が検査する）。
 */
declare const FONT: "system-ui, -apple-system, \"Segoe UI\", \"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"Noto Sans JP\", \"Yu Gothic UI\", Meiryo, sans-serif";
export {};
