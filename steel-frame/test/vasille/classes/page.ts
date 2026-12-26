import { JSDOM } from "jsdom";
import { Expression, KindOfIValue, Reactive, Reference } from "../../../src/vasille/index.js";

export function page() {
    const page = new JSDOM(`
        <html>
            <head>
            </head>
            <body>
            </body>
        </html>
    `);

    global.HTMLElement = page.window.HTMLElement;
    global.SVGElement = page.window.SVGElement;

    return page.window;
}

export class TestExpression<T, Args extends unknown[]> extends Expression<T, Args, unknown> {
    public constructor(func: (...args: Args) => T, values: KindOfIValue<Args, unknown>, ctx: Reactive) {
        super(func, args => new Reference(func.apply(null, args)), values, ctx);
    }
}
