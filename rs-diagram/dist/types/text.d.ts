/**
 * rs-diagram テキストユーティリティ（純粋関数層）
 *
 * SVG の <text> には自動の省略（…）も折り返しも無いので、ここで行う。
 * 計測関数（measure: 文字列 → 幅px）は注入する。DOM があれば実測、無ければ
 * estimateTextWidth の概算を使う（= node 単体でテストできる）。
 */
/** 全角相当（1em 幅）で描かれる文字か */
export function isWideChar(ch: any): boolean;
/** テキスト幅の概算（px）。太字は少し広めに見積もる */
export function estimateTextWidth(str: any, fontSize?: number, weight?: number): number;
/**
 * maxWidth に収まるよう末尾を「…」で省略する。
 * @param {string} str
 * @param {number} maxWidth
 * @param {(s: string) => number} measure 幅を返す関数
 * @returns {string} 収まる文字列（1文字も入らなければ ''）
 */
export function truncateText(str: string, maxWidth: number, measure: (s: string) => number, ellipsis?: string): string;
/**
 * maxWidth で折り返した行の配列を返す（最大 maxLines 行。あふれたら最終行を省略）。
 * 改行は尊重する。半角は空白で、全角はどこでも折り返す。
 */
export function wrapText(str: any, maxWidth: any, measure: any, maxLines?: number): string[];
/**
 * アバター用のイニシャル。
 *   '山田 太郎' → '山田'（姓。3文字以上の姓は先頭1文字）
 *   'John Smith' → 'JS'
 *   'rs-diagram' → 'R'
 */
export function initialsOf(name: any, max?: number): string;
