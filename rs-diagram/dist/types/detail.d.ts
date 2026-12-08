/** HTML エスケープ（detail.render などで文字列 HTML を組み立てるとき用） */
export function escapeHtml(v: any): string;
/**
 * リンク先 / 画像URLの検査。許可: http(s)・相対URL・#・（リンクのみ）mailto / tel・（画像のみ）data:image / blob。
 * javascript: などは null を返す（= 表示しない）。
 */
export function safeUrl(url: any, { image }?: {
    image?: boolean | undefined;
}): string | null;
/** CSS の色として安全な値だけを通す（ノードのデータを style へ入れる前の検査） */
export function safeColor(color: any): string | null;
/** fields（配列 / オブジェクト）を [{ label, value, href }] に正規化する */
export function normalizeFields(src: any): {
    label: string;
    value: string;
    href: string | null;
}[];
/** links と node.url を [{ label, url, target, primary, download }] に正規化する（危険なURLは落とす） */
export function normalizeLinks(src: any, url: any, openLabel?: string): {
    label: string;
    url: string;
    target: any;
    primary: boolean;
    download: any;
}[];
/** このノードに詳細として見せる内容があるか（既定の「クリックで開く対象」判定） */
export function hasDetailContent(node: any): boolean;
/**
 * ノードから詳細パネルの表示データを組み立てる（純粋関数）。
 * 優先順位: node.detail > ノードタイプの detail(node) > ノード直下の同名プロパティ。
 * @param {object} node
 * @param {object} [options] detail オプション（fields / links の関数・labels・allowHtml）
 * @param {object} [def] ノードタイプ定義（def.detail(node) があれば使う）
 */
export function resolveDetail(node: object, options?: object, def?: object): {
    id: any;
    name: string;
    title: string;
    description: string;
    image: string | null;
    cover: string | null;
    icon: string | null;
    accent: string | null;
    person: boolean;
    tags: string[];
    fields: {
        label: string;
        value: string;
        href: string | null;
    }[];
    links: {
        label: string;
        url: string;
        target: any;
        primary: boolean;
        download: any;
    }[];
    html: string | null;
};
/** detail オプションを正規化する（true は既定設定） */
export function normalizeDetailOptions(opt: any): any;
export class DetailController {
    constructor(diagram: any, options: any);
    diagram: any;
    options: any;
    root: any;
    panel: any;
    nodeId: any;
    _sig: string;
    _lastFocus: any;
    _onClick: (e: any) => void;
    _onDbl: (e: any) => void;
    _onModel: () => void;
    _onDocKey: (e: any) => void;
    _onWrapKey: (e: any) => void;
    get isOpen(): boolean;
    /** このノードで詳細を開けるか（filter があれば優先） */
    accepts(node: any): boolean;
    _trigger(kind: any, e: any): void;
    /** 指定ノードの詳細を開く。開けたら true */
    open(id: any): boolean;
    /** 図のテーマ（CSS変数・テーマクラス）を body 直下のモーダルへ引き継ぐ */
    _copyTheme(root: any): void;
    /** パネルの中身を（再）構築する */
    _fill(node: any): void;
    /** 表示中のノードが消えたら閉じ、内容が変わったら描き直す */
    _sync(): void;
    /** モーダル表示中のキー操作（Esc で閉じる・Tab をパネル内に閉じ込める） */
    _key(e: any): void;
    /** 閉じる。開いていたら true */
    close({ restoreFocus }?: {
        restoreFocus?: boolean | undefined;
    }): boolean;
    destroy(): void;
}
