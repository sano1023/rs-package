export function getTemplate(name: any): any;
/**
 * テンプレを展開する。
 * @returns {{ nodes, links, lanes, nodeTypes, layout, layoutOptions }}
 */
export function expandTemplate(name: any, data: any): {
    nodes: any;
    links: any;
    lanes: any;
    nodeTypes: any;
    layout: any;
    layoutOptions: any;
};
/**
 * 組織図の人物カード（顔写真＋氏名＋役職）。カード（card）と同じ項目・同じデザイン指定が使える:
 *   image（写真URL）/ name / title / accent（部署色）/ variant（デザイン）/ tone / badge / tags / status
 */
export const orgPerson: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
export namespace ER_TABLE {
    let head: number;
    let row: number;
    let pad: number;
}
/** ER図のテーブル（見出し＋カラム行。pk / fk は小さなバッジで示す） */
export const erTable: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
/** ネットワーク機器（種別アイコン＋ラベルのタイル。kind: cloud / router / switch / pc / server / db / wifi / mobile） */
export const netDevice: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
export namespace SEAT_SIZE {
    let width: number;
    let height: number;
}
/** 座席（アバター＋氏名。空席は破線の枠） */
export const seat: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
};
export const templateNodeTypes: {
    defaults: any;
    anchors: string[];
    shape: string;
    labelPosition: string;
}[];
export namespace templates {
    namespace orgchart {
        export let label: string;
        export { orgchartBuild as build };
        export let nodeTypes: {
            defaults: any;
            anchors: string[];
            shape: string;
            labelPosition: string;
        }[];
        export let layout: string;
        export namespace layoutOptions {
            let direction: string;
            let gapX: number;
            let gapY: number;
        }
    }
    namespace approval {
        let label_1: string;
        export { label_1 as label };
        export { approvalBuild as build };
        let layout_1: string;
        export { layout_1 as layout };
        export namespace layoutOptions_1 {
            let direction_1: string;
            export { direction_1 as direction };
            let gapX_1: number;
            export { gapX_1 as gapX };
            let gapY_1: number;
            export { gapY_1 as gapY };
        }
        export { layoutOptions_1 as layoutOptions };
    }
    namespace er {
        let label_2: string;
        export { label_2 as label };
        export { erBuild as build };
        let nodeTypes_1: {
            defaults: any;
            anchors: string[];
            shape: string;
            labelPosition: string;
        }[];
        export { nodeTypes_1 as nodeTypes };
        let layout_2: string;
        export { layout_2 as layout };
        export namespace layoutOptions_2 {
            export let cols: number;
            let gapX_2: number;
            export { gapX_2 as gapX };
            let gapY_2: number;
            export { gapY_2 as gapY };
        }
        export { layoutOptions_2 as layoutOptions };
    }
    namespace network {
        let label_3: string;
        export { label_3 as label };
        export { networkBuild as build };
        let nodeTypes_2: {
            defaults: any;
            anchors: string[];
            shape: string;
            labelPosition: string;
        }[];
        export { nodeTypes_2 as nodeTypes };
        let layout_3: string;
        export { layout_3 as layout };
        export namespace layoutOptions_3 {
            let direction_2: string;
            export { direction_2 as direction };
            let gapX_3: number;
            export { gapX_3 as gapX };
            let gapY_3: number;
            export { gapY_3 as gapY };
        }
        export { layoutOptions_3 as layoutOptions };
    }
    namespace seating {
        let label_4: string;
        export { label_4 as label };
        export { seatingBuild as build };
        let nodeTypes_3: {
            defaults: any;
            anchors: string[];
            shape: string;
            labelPosition: string;
        }[];
        export { nodeTypes_3 as nodeTypes };
        let layout_4: null;
        export { layout_4 as layout };
    }
    namespace familytree {
        let label_5: string;
        export { label_5 as label };
        export { buildFamilyTree as build };
        let nodeTypes_4: {
            defaults: any;
            anchors: string[];
            shape: string;
            labelPosition: string;
        }[];
        export { nodeTypes_4 as nodeTypes };
        let layout_5: null;
        export { layout_5 as layout };
    }
}
export const TEMPLATE_NAMES: string[];
/**
 * 組織図。data: { people: [{ id, name, title, parent, image?, accent?, url?, detail?, … }], variant?, tone? }
 *   - 人物のプロパティはそのままノードへ引き継ぐ（image / url / detail / tags / badge など）
 *   - variant / tone を data に書くと全員のカードデザインをまとめて指定できる（個別指定が優先）
 */
declare function orgchartBuild(data: any): {
    nodes: any;
    links: any;
};
declare function approvalBuild(data: any): {
    nodes: any;
    links: any;
};
declare function erBuild(data: any): {
    nodes: any;
    links: any;
};
declare function networkBuild(data: any): {
    nodes: any;
    links: any;
};
declare function seatingBuild(data: any): {
    nodes: any;
    links: never[];
};
import { buildFamilyTree } from './familytree.js';
export {};
