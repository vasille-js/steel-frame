import type { ElementStyleProps, SvgElementStyleProps } from "./spec/css.ts";
import type { HtmlTagMap } from "./spec/html.ts";
import { CssStyleInjector } from "../css/index.js";
import { SvgTagsMap } from "./spec/svg.js";

export type { TagEvents } from "./spec/html.ts";
export type { TagAttrs } from "./spec/html-attrs.js";
export type { TagProps } from "./spec/html-properties.js";

export type prefixedObject<T, P extends string> = {
    [K in keyof T as K extends string ? `${P}${K}` : never]?: T[K];
};
export type EventHandlers<T> = {
    [K in keyof T]: T[K] | [T[K], boolean | AddEventListenerOptions];
};

export type ClassItem = string | CssStyleInjector | false | null | undefined;

const internal = Symbol("internal");

export interface VasilleElement {
    [internal]: typeof internal;
}

export type VasilleChild = VasilleElement | string | number | boolean | null | undefined;
export type VasilleSlot = VasilleChild | VasilleChild[];

type HtmlInput<K extends keyof HTMLElementTagNameMap & keyof HtmlTagMap> = {
    callback?: (node: HTMLElementTagNameMap[K]) => void | HTMLElementTagNameMap[K] | (() => void);
    class?: ClassItem[] | string | CssStyleInjector;
    style?: ElementStyleProps | string;
    "vasille:slot"?: VasilleSlot;
} & Partial<HtmlTagMap[K]["attrs"]> &
    prefixedObject<EventHandlers<HtmlTagMap[K]["events"]>, "on"> &
    Partial<prefixedObject<HtmlTagMap[K]["props"], "property:">>;

type SvgInput<K extends keyof SVGElementTagNameMap & keyof SvgTagsMap> = {
    callback?: (node: SVGElementTagNameMap[K]) => void | SVGElementTagNameMap[K] | (() => void);
    class?: ClassItem[] | string | CssStyleInjector;
    style?: SvgElementStyleProps | string;
    "vasille:slot"?: VasilleSlot;
} & Partial<SvgTagsMap[K]["attrs"]> &
    prefixedObject<EventHandlers<SvgTagsMap[K]["events"]>, "on">;

export declare namespace JSX {
    // Valid JSX tags: all the valid lowercase tags and function components
    type ElementType = keyof IntrinsicElements | ((props: any) => void);
    type Element = VasilleElement;
    type ElementClass = VasilleElement;

    interface ElementChildrenAttribute {
        "vasille:slot": VasilleSlot;
    }

    interface IntrinsicElements {
        a: HtmlInput<"a"> | SvgInput<"a">;
        abbr: HtmlInput<"abbr">;
        address: HtmlInput<"address">;
        animate: SvgInput<"animate">;
        animateMotion: SvgInput<"animateMotion">;
        animateTransform: SvgInput<"animateTransform">;
        area: HtmlInput<"area">;
        article: HtmlInput<"article">;
        aside: HtmlInput<"aside">;
        audio: HtmlInput<"audio">;
        b: HtmlInput<"b">;
        base: HtmlInput<"base">;
        bdi: HtmlInput<"bdi">;
        bdo: HtmlInput<"bdo">;
        blockquote: HtmlInput<"blockquote">;
        body: HtmlInput<"body">;
        br: HtmlInput<"br">;
        button: HtmlInput<"button">;
        canvas: HtmlInput<"canvas">;
        caption: HtmlInput<"caption">;
        circle: SvgInput<"circle">;
        cite: HtmlInput<"cite">;
        clipPath: SvgInput<"clipPath">;
        code: HtmlInput<"code">;
        col: HtmlInput<"col">;
        colgroup: HtmlInput<"colgroup">;
        data: HtmlInput<"data">;
        datalist: HtmlInput<"datalist">;
        dd: HtmlInput<"dd">;
        defs: SvgInput<"defs">;
        del: HtmlInput<"del">;
        desc: SvgInput<"desc">;
        details: HtmlInput<"details">;
        dfn: HtmlInput<"dfn">;
        dialog: HtmlInput<"dialog">;
        div: HtmlInput<"div">;
        dl: HtmlInput<"dl">;
        dt: HtmlInput<"dt">;
        ellipse: SvgInput<"ellipse">;
        em: HtmlInput<"em">;
        embed: HtmlInput<"embed">;
        feBlend: SvgInput<"feBlend">;
        feColorMatrix: SvgInput<"feColorMatrix">;
        feComponentTransfer: SvgInput<"feComponentTransfer">;
        feComposite: SvgInput<"feComposite">;
        feConvolveMatrix: SvgInput<"feConvolveMatrix">;
        feDiffuseLighting: SvgInput<"feDiffuseLighting">;
        feDisplacementMap: SvgInput<"feDisplacementMap">;
        feDistantLight: SvgInput<"feDistantLight">;
        feFlood: SvgInput<"feFlood">;
        feFuncA: SvgInput<"feFuncA">;
        feFuncB: SvgInput<"feFuncB">;
        feFuncG: SvgInput<"feFuncG">;
        feFuncR: SvgInput<"feFuncR">;
        feGaussianBlur: SvgInput<"feGaussianBlur">;
        feImage: SvgInput<"feImage">;
        feMerge: SvgInput<"feMerge">;
        feMergeNode: SvgInput<"feMergeNode">;
        feMorphology: SvgInput<"feMorphology">;
        feOffset: SvgInput<"feOffset">;
        fePointLight: SvgInput<"fePointLight">;
        feSpecularLighting: SvgInput<"feSpecularLighting">;
        feSpotLight: SvgInput<"feSpotLight">;
        feTile: SvgInput<"feTile">;
        feTurbulence: SvgInput<"feTurbulence">;
        fieldset: HtmlInput<"fieldset">;
        figcaption: HtmlInput<"figcaption">;
        figure: HtmlInput<"figure">;
        filter: SvgInput<"filter">;
        footer: HtmlInput<"footer">;
        foreignObject: SvgInput<"foreignObject">;
        form: HtmlInput<"form">;
        g: SvgInput<"g">;
        h1: HtmlInput<"h1">;
        h2: HtmlInput<"h2">;
        h3: HtmlInput<"h3">;
        h4: HtmlInput<"h4">;
        h5: HtmlInput<"h5">;
        h6: HtmlInput<"h6">;
        head: HtmlInput<"head">;
        header: HtmlInput<"header">;
        hgroup: HtmlInput<"hgroup">;
        hr: HtmlInput<"hr">;
        i: HtmlInput<"i">;
        iframe: HtmlInput<"iframe">;
        image: SvgInput<"image">;
        img: HtmlInput<"img">;
        input: HtmlInput<"input">;
        ins: HtmlInput<"ins">;
        kbd: HtmlInput<"kbd">;
        label: HtmlInput<"label">;
        legend: HtmlInput<"legend">;
        li: HtmlInput<"li">;
        line: SvgInput<"line">;
        linearGradient: SvgInput<"linearGradient">;
        link: HtmlInput<"link">;
        main: HtmlInput<"main">;
        map: HtmlInput<"map">;
        mark: HtmlInput<"mark">;
        marker: SvgInput<"marker">;
        mask: SvgInput<"mask">;
        menu: HtmlInput<"menu">;
        meta: HtmlInput<"meta">;
        metadata: SvgInput<"metadata">;
        meter: HtmlInput<"meter">;
        mpath: SvgInput<"mpath">;
        nav: HtmlInput<"nav">;
        noscript: HtmlInput<"noscript">;
        object: HtmlInput<"object">;
        ol: HtmlInput<"ol">;
        optgroup: HtmlInput<"optgroup">;
        option: HtmlInput<"option">;
        output: HtmlInput<"output">;
        p: HtmlInput<"p">;
        path: SvgInput<"path">;
        pattern: SvgInput<"pattern">;
        picture: HtmlInput<"picture">;
        polygon: SvgInput<"polygon">;
        polyline: SvgInput<"polyline">;
        pre: HtmlInput<"pre">;
        progress: HtmlInput<"progress">;
        q: HtmlInput<"q">;
        radialGradient: SvgInput<"radialGradient">;
        rect: SvgInput<"rect">;
        rp: HtmlInput<"rp">;
        rt: HtmlInput<"rt">;
        ruby: HtmlInput<"ruby">;
        s: HtmlInput<"s">;
        samp: HtmlInput<"samp">;
        section: HtmlInput<"section">;
        select: HtmlInput<"select">;
        set: SvgInput<"set">;
        slot: HtmlInput<"slot">;
        small: HtmlInput<"small">;
        source: HtmlInput<"source">;
        span: HtmlInput<"span">;
        stop: SvgInput<"stop">;
        strong: HtmlInput<"strong">;
        style: HtmlInput<"style">;
        sub: HtmlInput<"sub">;
        summary: HtmlInput<"summary">;
        sup: HtmlInput<"sub">;
        svg: SvgInput<"svg">;
        switch: SvgInput<"switch">;
        symbol: SvgInput<"symbol">;
        table: HtmlInput<"table">;
        tbody: HtmlInput<"tbody">;
        td: HtmlInput<"td">;
        template: HtmlInput<"template">;
        text: SvgInput<"text">;
        textarea: HtmlInput<"textarea">;
        textPath: SvgInput<"textPath">;
        tfoot: HtmlInput<"tfoot">;
        th: HtmlInput<"th">;
        thead: HtmlInput<"thead">;
        time: HtmlInput<"time">;
        title: HtmlInput<"title"> | SvgInput<"title">;
        tr: HtmlInput<"tr">;
        track: HtmlInput<"track">;
        tspan: SvgInput<"tspan">;
        u: HtmlInput<"u">;
        ul: HtmlInput<"ul">;
        use: SvgInput<"use">;
        var: HtmlInput<"var">;
        video: HtmlInput<"video">;
        view: SvgInput<"view">;
        wbr: HtmlInput<"wbr">;
    }
}
