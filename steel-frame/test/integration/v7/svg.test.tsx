import { testComponent } from "../testComponent.js";
import { component, If } from "steel-frame";

it("generates svg", function () {
    const [control, body] = testComponent(
        component(() => {
            let wr_ = false;

            <svg width={10} height={10} systemLanguage={"ru"}>
                <circle cx={5} cy={5} r={5} />
                <If r_condition={wr_}>
                    <rect width={5} height={5} x={5} y={5} />
                </If>
            </svg>;

            return {
                set(state: boolean) {
                    wr_ = state;
                },
            };
        }),
    );

    expect(body.children.length).toBe(1);
    expect(body.children[0].children.length).toBe(1);
    expect(body.children[0].getAttributeNames()).toEqual(["width", "height", "systemLanguage"]);
    control.set(true);
    expect(body.children[0].children.length).toBe(2);
    expect(body.children[0].children[0]).toBeInstanceOf(global.SVGElement);
    expect(body.children[0].children[1]).toBeInstanceOf(global.SVGElement);
});

it("generates html inside if svg", function () {
    const [_control, body] = testComponent(
        component(() => {
            <svg width={10} height={10}>
                <foreignObject>
                    <a>Link</a>
                </foreignObject>
            </svg>;
        }),
    );

    expect(body.children.length).toBe(1);
    expect(body.children[0].children.length).toBe(1);
    expect(body.children[0].children[0].children.length).toBe(1);
    expect(body.children[0].children[0].children[0]).toBeInstanceOf(global.HTMLElement);
});
