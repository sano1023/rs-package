/**
 * HTML で描くノードタイプを定義する。
 * @param {object} def
 *   - name: タイプ名（必須）
 *   - render(node, ctx): HTML 文字列 or 要素を返す（必須）。ctx = { node, width, height, theme, diagram, escape }
 *   - defaults: { width, height }
 *   - interactive: HTML 内のリンクやボタンを操作可能にする（既定 false = ノード全体が1つの掴める面）
 *   - className: 埋め込みコンテナに付けるクラス
 *   - unmount({ node, element, diagram }): ノードの DOM が破棄されるときの後片付け（任意）
 *   - その他 defineNodeType のオプション（anchors / shape / defaultSize / detail …）
 */
export function defineHtmlNode(def: object): {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
