import { JSDOM } from "jsdom";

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
