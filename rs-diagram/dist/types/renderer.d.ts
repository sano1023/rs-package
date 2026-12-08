/**
 * SVG 要素を、単独のファイルとして開ける XML 文字列にする（書き出し用）。
 * outerHTML（HTML の規則）で文字列にすると、ノーブレークスペースが &nbsp; になる・<img> や <br> が
 * 閉じられない、などで XML として壊れ、SVG ファイルや PNG 書き出しの画像として読み込めなくなる。
 * 渡した要素から xmlns 属性を外すため、表示中の要素ではなく複製（cloneNode）を渡すこと。
 */
export function serializeSVG(svg: any): any;
export const SVG_NS: "http://www.w3.org/2000/svg";
export class SVGRenderer {
    constructor(container: any);
    container: any;
    svg: SVGSVGElement;
    _measurer: any;
    _measureCache: Map<any, any>;
    /** 要素を生成する（親に追加しない・デタッチ）。差分描画で <g> を組み立ててから挿入する用 */
    create(tag: any, attrs?: {}): any;
    el(tag: any, attrs?: {}, parent?: SVGSVGElement): any;
    attr(node: any, attrs: any): any;
    /** 子要素をすべて取り除く */
    empty(node: any): void;
    group(attrs: {} | undefined, parent: any): any;
    rect(attrs: any, parent: any): any;
    circle(attrs: any, parent: any): any;
    ellipse(attrs: any, parent: any): any;
    line(attrs: any, parent: any): any;
    path(attrs: any, parent: any): any;
    polygon(attrs: any, parent: any): any;
    image(attrs: any, parent: any): any;
    text(str: any, attrs: any, parent: any): any;
    /**
     * テキスト幅（px）。DOM で実測し、実測できない環境（非表示・未接続）では概算を返す。
     * @param {string} str
     * @param {number} fontSize
     * @param {{ family?: string, weight?: number|string }} [opts] 実際に描くフォントに合わせる
     */
    measureText(str: string, fontSize?: number, opts?: {
        family?: string;
        weight?: number | string;
    }): any;
    /**
     * maxWidth に収まるよう末尾を「…」で省略した文字列を返す（SVG の text に自動省略は無い）。
     * 概算で明らかに収まる場合は実測を省く（大量ノードでも速い）。
     */
    fitText(str: any, maxWidth: any, fontSize?: number, opts?: {}): string;
    /** エクスポート用のSVG文字列 */
    toSVGString(): any;
    destroy(): void;
}
