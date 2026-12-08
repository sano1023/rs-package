/** clipPath 等に使う一意ID（図ごとの連番） */
export function uid(ctx: any, tag?: string): string;
/** 影を落としてよい塗りか（none / transparent / 半透明の面に影を敷くと、影そのものが透けて見えてしまう） */
export function hasSolidFill(fill: any): boolean;
/**
 * 角丸矩形の影を描く。
 * @param {object} box { x, y, width, height, radius }
 * @param {object} [opts] { strength = 1, parent }
 */
export function shadow(ctx: any, box: object, opts?: object): any;
/**
 * 任意形状の影を描く。make(attrs, parent) は「その形状を attrs を足して描く」関数。
 *   shapeShadow(ctx, (a, p) => renderer.ellipse({ cx, cy, rx, ry, ...a }, p));
 */
export function shapeShadow(ctx: any, make: any, opts?: {}): any;
/**
 * カードの面（影つきの角丸矩形）を描く。
 * @param {object} [opts] { x, y, width, height, radius, fill, stroke, strokeWidth, strokeOpacity, dash, shadow, class, parent }
 */
export function surface(ctx: any, opts?: object): any;
/**
 * 省略つきの1行テキストを描く（maxWidth を超える分は「…」）。
 * 省略が起きると ctx.truncated = true になる（呼び出し側でツールチップを付ける判断に使える）。
 * @param {object} [opts] { x, y, maxWidth, size, weight, color, opacity, anchor, halo, class, parent }
 */
export function text(ctx: any, str: any, opts?: object): any;
/**
 * 折り返しテキスト（最大 maxLines 行。あふれたら最終行を省略）を描く。y は1行目の中心。
 * @returns {number} 描いた行数
 */
export function lines(ctx: any, str: any, opts?: {}): number;
/**
 * アバター（顔写真 / アイコン / イニシャル）を描く。
 * 画像は読み込めるまで（または失敗時は）イニシャルを表示する。
 * @param {object} opts
 *   { x, y, size, shape: 'circle'|'rounded'|'square', image, name, initials, icon,
 *     color（イニシャルの基調色）, ring（背景色の縁取り。既定 true）, ringColor, accent（外側のリング色）, status, parent }
 */
export function avatar(ctx: any, opts?: object): any;
/**
 * バッジ（小さなピル）を描く。y はピルの中心。right（右端基準）か x（左端基準）で位置を決める。
 * opts: { right | x, y, color, textColor, outline（縁取りの色。'none' で無し）, size, height, parent }
 * @param {string|{text, color?, textColor?}} value
 * @returns {{ width: number }|null}
 */
export function badge(ctx: any, value: string | {
    text: any;
    color?: any;
    textColor?: any;
}, opts?: {}): {
    width: number;
} | null;
/**
 * タグ（チップの列）を1行に描く。入りきらない分は「+N」にまとめる。y はチップの中心。
 * @param {string[]} tags
 * @param {object} opts { x, y, maxWidth, align: 'start'|'middle', size, color, textColor, fillOpacity }
 */
export function chips(ctx: any, tags: string[], opts?: object): number;
/** 上辺だけ角丸の矩形パス（カバー画像・帯用） */
export function topRoundedPath(w: any, h: any, r: any): string;
/**
 * カードの縁に沿ったアクセントの帯（角丸に沿って切り取られる）。
 * @param {object} opts { side: 'left'|'top', color, size = 4, radius, width, height }
 */
export function accentBar(ctx: any, opts?: object): any;
/**
 * ノードからカード表示用の値を取り出す（base はタイプ側の既定値）。
 * 主な項目: name（無ければ label）/ title（無ければ subtitle）/ description / image / icon / initials /
 *   accent / badge / tags / status / variant / tone / avatar / avatarShape / avatarSize / avatarColor /
 *   avatarRing / accentBar / radius
 */
export function cardProps(node: any, base?: {}): {
    name: string;
    title: string;
    description: string;
    image: any;
    icon: any;
    initials: any;
    accent: any;
    badge: any;
    tags: any;
    status: any;
    variant: any;
    tone: any;
    avatar: any;
    avatarShape: any;
    avatarSize: number | null;
    avatarColor: any;
    avatarRing: any;
    accentBar: any;
    radius: any;
};
/**
 * カードのデザイン（variant）を追加・差し替えする。
 *   defineCardVariant('ticket', { size: (P) => ({ width: 200, height: 80 }), draw(ctx, P, T) { … } });
 *   → { type: 'card', variant: 'ticket' } やテンプレートの variant 指定で使える
 * draw(ctx, P, T): ctx = ノード描画コンテキスト / P = cardProps の結果 / T = tone 解決済みの色
 */
export function defineCardVariant(name: any, def: any): any;
/** カードの既定サイズ（variant と内容から算出） */
export function cardDefaultSize(node: any, base?: {}): {
    width: any;
    height: any;
};
/**
 * カードを描く（card / org-person などカード系ノードタイプの draw 本体）。
 * @param {object} ctx ノード描画コンテキスト
 * @param {object} [base] タイプ側の既定値（variant など）
 */
export function drawCard(ctx: object, base?: object): void;
/** カードの角の丸み（選択枠を形に沿わせる用） */
export function cardCornerRadius(node: any, theme: any, base?: {}): number;
/**
 * カード系のノードタイプを作る（card 本体のほか、組織図・家系図の人物カードもこれで定義している）。
 *   defineCardType({ name: 'member', base: { variant: 'vertical', tone: 'tinted' } })
 * @param {object} def { name, base?（variant などの既定値）, map?(node) → カード用プロパティ, ...defineNodeType のオプション }
 */
export function defineCardType(def: object): {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
export namespace cardKit {
    export { surface };
    export { shadow };
    export { shapeShadow };
    export { text };
    export { lines };
    export { avatar };
    export { badge };
    export { chips };
    export { accentBar };
    export { topRoundedPath };
    export { uid };
    export { hasSolidFill };
    export function toneSurface(ctx: any, T: any, opts: any): any;
}
export namespace CARD_VARIANTS {
    export { horizontal };
    export { vertical };
    export { cover };
    export { compact };
    export { profile };
    export { minimal };
}
/** デザイン名の一覧（defineCardVariant で追加した分も入る） */
export const CARD_VARIANT_NAMES: string[];
/** カード（画像・顔写真つきのアイテム） */
export const card: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
declare namespace horizontal {
    let label: string;
    function size(P: any): {
        width: number;
        height: number;
    };
    function draw(ctx: any, P: any, T: any): void;
}
declare namespace vertical {
    let label_1: string;
    export { label_1 as label };
    export function size(P: any): {
        width: number;
        height: number;
    };
    export function draw(ctx: any, P: any, T: any): void;
}
declare namespace cover {
    let label_2: string;
    export { label_2 as label };
    export function size(P: any): {
        width: number;
        height: number;
    };
    export function draw(ctx: any, P: any, T: any): void;
}
declare namespace compact {
    let label_3: string;
    export { label_3 as label };
    export function size(P: any): {
        width: number;
        height: number;
    };
    export function draw(ctx: any, P: any, T: any): void;
}
declare namespace profile {
    let label_4: string;
    export { label_4 as label };
    export function size(P: any): {
        width: number;
        height: number;
    };
    export function draw(ctx: any, P: any, T: any): void;
}
declare namespace minimal {
    let label_5: string;
    export { label_5 as label };
    export function size(P: any): {
        width: number;
        height: number;
    };
    export function draw(ctx: any, P: any, T: any): void;
}
export {};
