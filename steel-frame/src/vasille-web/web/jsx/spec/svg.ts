import { EventHandler } from "./html-attrs.js";
import {
    AAttrs,
    AnimateAttrs,
    AnimateMotionAttrs,
    AnimateTransformAttrs,
    CircleAttrs,
    ClipPathAttrs,
    DefsAttrs,
    DescAttrs,
    EllipseAttrs,
    FeBlendAttrs,
    FeColorMatrixAttrs1,
    FeColorMatrixAttrs2,
    FeColorMatrixAttrs3,
    FeComponentTransferAttrs,
    FeCompositeAttrs,
    FeConvolveMatrixAttrs,
    FeDiffuseLightingAttrs,
    FeDisplacementMapAttrs,
    FeDistantLightAttrs,
    FeDropShadowAttrs,
    FeFloodAttrs,
    FeFuncAAttrs,
    FeFuncBAttrs,
    FeFuncGAttrs,
    FeFuncRAttrs,
    FeGaussianBlurAttrs,
    FeImageAttrs,
    FeMergeAttrs,
    FeMergeNodeAttrs,
    FeMorphologyAttrs,
    FeOffsetAttrs,
    FePointLightAttrs,
    FeSpecularLightingAttrs,
    FeSpotLightAttrs,
    FeTileAttrs,
    FeTurbulenceAttrs,
    FilterAttrs,
    ForeignObjectAttrs,
    GAttrs,
    ImageAttrs,
    LinearGradientAttrs,
    LineAttrs,
    MarkerAttrs,
    MaskAttrs,
    MetadataAttrs,
    MPathAttrs,
    PathAttrs,
    PatternAttrs,
    PolygonAttrs,
    PolylineAttrs,
    RadialGradientAttrs,
    RectAttrs,
    SetAttrs,
    StopAttrs,
    SvgAttrs,
    SwitchAttrs,
    SymbolAttrs,
    TextAttrs,
    TextPathAttrs,
    TitleAttrs,
    TSpanAttrs,
    UseAttrs,
    ViewAttrs,
} from "./svg-attrs.js";

export interface SvgTag<Attrs, Events> {
    attrs: Attrs;
    events: Events;
}

export type TagEvents<Target> = {
    [K in keyof SVGElementEventMap]: EventHandler<SVGElementEventMap[K], Target> | undefined;
};

export interface SvgTagsMap {
    a: SvgTag<AAttrs, TagEvents<SVGAElement>>;
    animate: SvgTag<AnimateAttrs, TagEvents<SVGAnimateElement>>;
    animateMotion: SvgTag<AnimateMotionAttrs, TagEvents<SVGAnimateMotionElement>>;
    animateTransform: SvgTag<AnimateTransformAttrs, TagEvents<SVGAnimateTransformElement>>;
    circle: SvgTag<CircleAttrs, TagEvents<SVGCircleElement>>;
    clipPath: SvgTag<ClipPathAttrs, TagEvents<SVGClipPathElement>>;
    defs: SvgTag<DefsAttrs, TagEvents<SVGDefsElement>>;
    desc: SvgTag<DescAttrs, TagEvents<SVGDescElement>>;
    ellipse: SvgTag<EllipseAttrs, TagEvents<SVGEllipseElement>>;
    feBlend: SvgTag<FeBlendAttrs, TagEvents<SVGFEBlendElement>>;
    feColorMatrix: SvgTag<
        FeColorMatrixAttrs1 | FeColorMatrixAttrs2 | FeColorMatrixAttrs3,
        TagEvents<SVGFEColorMatrixElement>
    >;
    feComponentTransfer: SvgTag<FeComponentTransferAttrs, TagEvents<SVGFEComponentTransferElement>>;
    feComposite: SvgTag<FeCompositeAttrs, TagEvents<SVGFECompositeElement>>;
    feConvolveMatrix: SvgTag<FeConvolveMatrixAttrs, TagEvents<SVGFEConvolveMatrixElement>>;
    feDiffuseLighting: SvgTag<FeDiffuseLightingAttrs, TagEvents<SVGFEDiffuseLightingElement>>;
    feDisplacementMap: SvgTag<FeDisplacementMapAttrs, TagEvents<SVGFEDisplacementMapElement>>;
    feDistantLight: SvgTag<FeDistantLightAttrs, TagEvents<SVGFEDistantLightElement>>;
    feDropShadow: SvgTag<FeDropShadowAttrs, TagEvents<SVGFEDropShadowElement>>;
    feFlood: SvgTag<FeFloodAttrs, TagEvents<SVGFEFloodElement>>;
    feFuncA: SvgTag<FeFuncAAttrs, TagEvents<SVGFEFuncAElement>>;
    feFuncB: SvgTag<FeFuncBAttrs, TagEvents<SVGFEFuncBElement>>;
    feFuncG: SvgTag<FeFuncGAttrs, TagEvents<SVGFEFuncGElement>>;
    feFuncR: SvgTag<FeFuncRAttrs, TagEvents<SVGFEFuncRElement>>;
    feGaussianBlur: SvgTag<FeGaussianBlurAttrs, TagEvents<SVGFEGaussianBlurElement>>;
    feImage: SvgTag<FeImageAttrs, TagEvents<SVGFEImageElement>>;
    feMerge: SvgTag<FeMergeAttrs, TagEvents<SVGFEMergeElement>>;
    feMergeNode: SvgTag<FeMergeNodeAttrs, TagEvents<SVGFEMergeNodeElement>>;
    feMorphology: SvgTag<FeMorphologyAttrs, TagEvents<SVGFEMorphologyElement>>;
    feOffset: SvgTag<FeOffsetAttrs, TagEvents<SVGFEOffsetElement>>;
    fePointLight: SvgTag<FePointLightAttrs, TagEvents<SVGFEPointLightElement>>;
    feSpecularLighting: SvgTag<FeSpecularLightingAttrs, TagEvents<SVGFESpecularLightingElement>>;
    feSpotLight: SvgTag<FeSpotLightAttrs, TagEvents<SVGFESpotLightElement>>;
    feTile: SvgTag<FeTileAttrs, SVGFETileElement>;
    feTurbulence: SvgTag<FeTurbulenceAttrs, TagEvents<SVGFETurbulenceElement>>;
    filter: SvgTag<FilterAttrs, TagEvents<SVGFilterElement>>;
    foreignObject: SvgTag<ForeignObjectAttrs, TagEvents<SVGForeignObjectElement>>;
    g: SvgTag<GAttrs, TagEvents<SVGGElement>>;
    image: SvgTag<ImageAttrs, TagEvents<SVGImageElement>>;
    line: SvgTag<LineAttrs, TagEvents<SVGLineElement>>;
    linearGradient: SvgTag<LinearGradientAttrs, TagEvents<SVGLinearGradientElement>>;
    marker: SvgTag<MarkerAttrs, TagEvents<SVGMarkerElement>>;
    mask: SvgTag<MaskAttrs, TagEvents<SVGMaskElement>>;
    metadata: SvgTag<MetadataAttrs, TagEvents<SVGMetadataElement>>;
    mpath: SvgTag<MPathAttrs, TagEvents<SVGMPathElement>>;
    path: SvgTag<PathAttrs, TagEvents<SVGPathElement>>;
    pattern: SvgTag<PatternAttrs, TagEvents<SVGPatternElement>>;
    polygon: SvgTag<PolygonAttrs, TagEvents<SVGPolygonElement>>;
    polyline: SvgTag<PolylineAttrs, TagEvents<SVGPolylineElement>>;
    radialGradient: SvgTag<RadialGradientAttrs, TagEvents<SVGRadialGradientElement>>;
    rect: SvgTag<RectAttrs, TagEvents<SVGRectElement>>;
    set: SvgTag<SetAttrs, TagEvents<SVGSetElement>>;
    stop: SvgTag<StopAttrs, TagEvents<SVGStopElement>>;
    svg: SvgTag<SvgAttrs, TagEvents<SVGSVGElement>>;
    switch: SvgTag<SwitchAttrs, TagEvents<SVGSwitchElement>>;
    symbol: SvgTag<SymbolAttrs, TagEvents<SVGSymbolElement>>;
    text: SvgTag<TextAttrs, TagEvents<SVGTextElement>>;
    textPath: SvgTag<TextPathAttrs, TagEvents<SVGTextPathElement>>;
    title: SvgTag<TitleAttrs, TagEvents<SVGTitleElement>>;
    tspan: SvgTag<TSpanAttrs, TagEvents<SVGTSpanElement>>;
    use: SvgTag<UseAttrs, TagEvents<SVGUseElement>>;
    view: SvgTag<ViewAttrs, TagEvents<SVGViewElement>>;
}
