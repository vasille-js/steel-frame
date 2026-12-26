import { AttributeBinding } from "./binding/attribute.js";
import { addClass, DynamicalClassBinding } from "./binding/class.js";
import { PropertyBinding } from "./binding/property.js";
import { stringifyStyleValue, StyleBinding } from "./binding/style.js";
import { CssStyleInjector } from "../css/index.js";
import { internalError, IRunner, IValue, safe, Tag, TextNode } from "../../../vasille/index.js";
import { Root } from "../../../vasille/classes/node/node.js";

export type AttrType<T> = IValue<T | string | null, unknown> | T | string | null | undefined;
export type StyleType<T> = T | number | number[] | IValue<string | number | number[] | undefined, unknown> | undefined;

export interface WebTagOptions {
    /** attributes */
    a?: Record<string, AttrType<number | boolean | string[]>>;
    /** classes */
    c?: (
        | string
        | CssStyleInjector
        | IValue<string | CssStyleInjector | false | null | undefined, unknown>
        | null
        | undefined
    )[];
    /** style */
    s?: Record<string, StyleType<string>>;
    /** events */
    e?: Record<string, ((...args: any[]) => any) | [(...args: any[]) => any, object | boolean]>;
    /** bindings */
    b?: Record<string, any>;
    /** slot */
    l?: (ctx: WebTag<WebTagOptions, WebRunner<WebTagOptions>>) => void;
    /** callback */
    k?: (node: Element) => void | Element | (() => void);
    /** run on destroy */
    d?: () => void;
}

export class WebTextNode<Options extends WebTagOptions, RunnerT extends WebRunner<Options>> extends TextNode<
    Node,
    Element,
    Options,
    RunnerT
> {
    declare public node: Text;

    public compose(): void {
        const text = this.data;

        this.node = this.r.document.createTextNode((text instanceof IValue ? text.V : text)?.toString() ?? "");

        if (text instanceof IValue) {
            this.handler = (v: unknown) => {
                this.node.replaceData(0, -1, v?.toString() ?? "");
            };
            text.on(this.handler);
        }
        this.parent.appendNode(this.node);
    }

    public override d(deep: number, keepNodes?: boolean) {
        /* istanbul ignore else */
        if (!keepNodes) {
            this.node.remove();
        }
        super.d(deep, keepNodes);
    }

    public override unmount(): void {
        this.node.remove();
    }

    public override remount(): void {
        if (this.next) {
            this.next.insertAdjacent(this.node);
        } else {
            this.parent.appendNode(this.node);
        }
    }

    protected firstChild(): Node {
        return this.node;
    }
}

export class WebTag<Options extends WebTagOptions, RunnerT extends WebRunner<Options>> extends Tag<
    Node,
    Element,
    Options,
    RunnerT
> {
    declare public node: Element;

    public compose(): void {
        const name = this.name;

        if (!name) {
            throw internalError("wrong Tag constructor call");
        }

        const doc = this.r.document;
        const parent = this.parent;
        const node =
            name === "svg" || (parent.node instanceof SVGElement && parent.node.tagName !== "foreignObject")
                ? doc.createElementNS("http://www.w3.org/2000/svg", name)
                : doc.createElement(name);
        const options = this.options;

        this.node = node;
        this.applyOptions(options);
        parent.appendNode(node);
        options.l?.(this);

        const destructor = options.k?.(node);

        if (typeof destructor === "function") {
            this.rod(destructor);
        }
        if (options.d) {
            this.rod(options.d);
        }
    }

    public override d(deep: number, keepNodes?: boolean) {
        super.d(deep, true);
        /* istanbul ignore else */
        if (!keepNodes) {
            this.node?.remove();
        }
    }

    public override unmount(): void {
        this.node?.remove();
    }

    public override remount(): void {
        const { node } = this;

        /* istanbul ignore else */
        if (node) {
            if (this.next) {
                this.next.insertAdjacent(node);
            } else {
                this.parent.appendNode(node);
            }
        }
    }

    protected applyOptions(options: WebTagOptions): void {
        const { node } = this;

        if (options.a && node) {
            for (const name in options.a) {
                const value = options.a[name];

                if (value instanceof IValue) {
                    this.bind(new AttributeBinding(this, name, value));
                } else {
                    /* istanbul ignore else */
                    if (typeof value === "boolean") {
                        /* istanbul ignore else */
                        if (name.startsWith("aria-")) {
                            node.setAttribute(name, `${value}`);
                        } else if (value) {
                            node.setAttribute(name, "");
                        }
                    } else if (value !== null && value !== undefined) {
                        node.setAttribute(name, value instanceof Array ? value.join(" ") : `${value}`);
                    }
                }
            }
        }

        if (options.c) {
            options.c.forEach(item => {
                if (item instanceof IValue) {
                    this.bind(new DynamicalClassBinding(this, item));
                } else if (typeof item == "string") {
                    addClass(this, item);
                } else {
                    /* istanbul ignore else */
                    if (item instanceof CssStyleInjector) {
                        addClass(this, item.inject());
                    }
                }
            });
        }

        if (options.s && node instanceof HTMLElement) {
            for (const name in options.s) {
                const value = options.s[name] as StyleType<string>;

                if (value instanceof IValue) {
                    this.bind(new StyleBinding(this, name, value));
                } else if (value) {
                    node.style.setProperty(name, stringifyStyleValue(value));
                }
            }
        }

        if (options.e && node) {
            for (const name in options.e) {
                const event = options.e[name];
                const handler = event instanceof Array ? event : ([event, {}] as const);

                node.addEventListener(
                    name,
                    safe(ev => (handler[0] as (...args: unknown[]) => unknown)(ev, node)),
                    handler[1],
                );
            }
        }

        if (options.b) {
            for (const k in options.b) {
                const value = options.b[k];

                if (!(value instanceof IValue)) {
                    (node as unknown as Record<string, unknown>)[k] = value;
                } else {
                    (node as unknown as Record<string, unknown>)[k] = value.V;
                    this.bind(new PropertyBinding(this, k, value));
                }
            }
        }
    }
}

export class WebRunner<Options extends WebTagOptions> implements IRunner<Node, Element, Options> {
    public readonly document: Document;

    public constructor(document: Document) {
        this.document = document;
    }

    insertBefore(node: Node, before: Element | Node): void {
        const parent = before.parentElement;

        /* istanbul ignore else */
        if (parent) {
            parent.insertBefore(node, before);
        }
    }
    appendChild(node: Element, child: Element | Node): void {
        node.appendChild(child);
    }
    textNode(
        parent: Root<Node, Element, Options, WebRunner<Options>>,
        text: unknown,
    ): TextNode<Node, Element, Options> {
        return new WebTextNode(text, parent);
    }
    tag(
        parent: Root<Node, Element, Options, WebRunner<Options>>,
        tagName: string,
        input: Options,
        cb?: ((ctx: Tag<Node, Element, Options>) => void) | undefined,
    ): Tag<Node, Element, Options> {
        if (cb) {
            input.l = cb as any;
        }

        return new WebTag(input, parent, tagName);
    }
}
