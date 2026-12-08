export const RsDiagram: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    modelValue: {
        type: ObjectConstructor;
        default: undefined;
    };
    nodes: {
        type: ArrayConstructor;
        default: undefined;
    };
    links: {
        type: ArrayConstructor;
        default: undefined;
    };
    lanes: {
        type: ArrayConstructor;
        default: undefined;
    };
    grid: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    palette: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    paletteItems: {
        type: ArrayConstructor;
        default: undefined;
    };
    styleBar: {
        type: BooleanConstructor;
        default: undefined;
    };
    contextMenu: {
        type: (ArrayConstructor | BooleanConstructor)[];
        default: undefined;
    };
    nodeTypes: {
        type: ArrayConstructor;
        default: undefined;
    };
    linkTypes: {
        type: ArrayConstructor;
        default: undefined;
    };
    template: {
        type: StringConstructor;
        default: undefined;
    };
    data: {
        type: ObjectConstructor;
        default: undefined;
    };
    virtualize: {
        type: BooleanConstructor;
        default: undefined;
    };
    virtualizeMargin: {
        type: NumberConstructor;
        default: undefined;
    };
    ariaLabel: {
        type: StringConstructor;
        default: undefined;
    };
    detail: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    nodeDefaults: {
        type: ObjectConstructor;
        default: undefined;
    };
    panOnDrag: {
        type: BooleanConstructor;
        default: undefined;
    };
    guides: {
        type: BooleanConstructor;
        default: undefined;
    };
    controls: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    wheel: {
        type: (StringConstructor | BooleanConstructor)[];
        default: undefined;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    theme: {
        type: (StringConstructor | ObjectConstructor)[];
        default: undefined;
    };
}>, () => import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("update:modelValue" | "change" | "init" | "selectionChange" | "nodeClick" | "nodeDblClick" | "nodeAdd" | "nodeRemove" | "linkAdd" | "linkRemove" | "layout" | "viewChange" | "detailOpen" | "detailClose")[], "update:modelValue" | "change" | "init" | "selectionChange" | "nodeClick" | "nodeDblClick" | "nodeAdd" | "nodeRemove" | "linkAdd" | "linkRemove" | "layout" | "viewChange" | "detailOpen" | "detailClose", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    modelValue: {
        type: ObjectConstructor;
        default: undefined;
    };
    nodes: {
        type: ArrayConstructor;
        default: undefined;
    };
    links: {
        type: ArrayConstructor;
        default: undefined;
    };
    lanes: {
        type: ArrayConstructor;
        default: undefined;
    };
    grid: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    palette: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    paletteItems: {
        type: ArrayConstructor;
        default: undefined;
    };
    styleBar: {
        type: BooleanConstructor;
        default: undefined;
    };
    contextMenu: {
        type: (ArrayConstructor | BooleanConstructor)[];
        default: undefined;
    };
    nodeTypes: {
        type: ArrayConstructor;
        default: undefined;
    };
    linkTypes: {
        type: ArrayConstructor;
        default: undefined;
    };
    template: {
        type: StringConstructor;
        default: undefined;
    };
    data: {
        type: ObjectConstructor;
        default: undefined;
    };
    virtualize: {
        type: BooleanConstructor;
        default: undefined;
    };
    virtualizeMargin: {
        type: NumberConstructor;
        default: undefined;
    };
    ariaLabel: {
        type: StringConstructor;
        default: undefined;
    };
    detail: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    nodeDefaults: {
        type: ObjectConstructor;
        default: undefined;
    };
    panOnDrag: {
        type: BooleanConstructor;
        default: undefined;
    };
    guides: {
        type: BooleanConstructor;
        default: undefined;
    };
    controls: {
        type: (BooleanConstructor | ObjectConstructor)[];
        default: undefined;
    };
    wheel: {
        type: (StringConstructor | BooleanConstructor)[];
        default: undefined;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    theme: {
        type: (StringConstructor | ObjectConstructor)[];
        default: undefined;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
    onChange?: ((...args: any[]) => any) | undefined;
    onInit?: ((...args: any[]) => any) | undefined;
    onSelectionChange?: ((...args: any[]) => any) | undefined;
    onNodeClick?: ((...args: any[]) => any) | undefined;
    onNodeDblClick?: ((...args: any[]) => any) | undefined;
    onNodeAdd?: ((...args: any[]) => any) | undefined;
    onNodeRemove?: ((...args: any[]) => any) | undefined;
    onLinkAdd?: ((...args: any[]) => any) | undefined;
    onLinkRemove?: ((...args: any[]) => any) | undefined;
    onLayout?: ((...args: any[]) => any) | undefined;
    onViewChange?: ((...args: any[]) => any) | undefined;
    onDetailOpen?: ((...args: any[]) => any) | undefined;
    onDetailClose?: ((...args: any[]) => any) | undefined;
}>, {
    grid: boolean | Record<string, any>;
    theme: string | Record<string, any>;
    detail: boolean | Record<string, any>;
    links: unknown[];
    data: Record<string, any>;
    template: string;
    modelValue: Record<string, any>;
    nodes: unknown[];
    lanes: unknown[];
    palette: boolean | Record<string, any>;
    paletteItems: unknown[];
    styleBar: boolean;
    contextMenu: boolean | unknown[];
    nodeTypes: unknown[];
    linkTypes: unknown[];
    virtualize: boolean;
    virtualizeMargin: number;
    ariaLabel: string;
    nodeDefaults: Record<string, any>;
    panOnDrag: boolean;
    guides: boolean;
    controls: boolean | Record<string, any>;
    wheel: string | boolean;
    readOnly: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
export default RsDiagram;
