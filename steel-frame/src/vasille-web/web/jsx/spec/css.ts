import type {
    ObsoletePropertiesHyphen,
    StandardPropertiesHyphen,
    SvgPropertiesHyphen,
    VendorPropertiesHyphen,
} from "csstype";

export type ElementStyleProps = StandardPropertiesHyphen<string | number | number[]> &
    VendorPropertiesHyphen<string | number | number[]> &
    ObsoletePropertiesHyphen<string | number | number[]> & { [variable: `--${string}`]: string };
export type SvgElementStyleProps = ElementStyleProps & SvgPropertiesHyphen<string | number | number[]>;
export type StyleSheetProps = {
    [K in keyof SvgElementStyleProps]: SvgElementStyleProps[K] | SvgElementStyleProps[K][];
};
