/**
 * 人物イラストの SVG 文字列を返す。
 * @param {string} seed 名前など（同じ種なら同じ絵）
 * @param {object} [opts] { sex: 'M'|'F', gray: boolean（白髪）, hair: 髪型名, bg, cloth, face: boolean（目と口を描く。既定 true） }
 */
export function sampleAvatarSVG(seed: string, opts?: object): string;
/** 人物イラストの data URL（そのまま node.image に渡せる） */
export function sampleAvatar(seed: any, opts?: {}): string;
