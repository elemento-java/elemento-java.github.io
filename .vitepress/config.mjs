import { defineConfig } from "vitepress";

// Redirect legacy URLs (elemento-java.github.io/elemento/*) to the root. Such paths only
// reach this site through its 404 page, so the script is a no-op for regular pages.
const legacyRedirect = `const legacy = /^\\/elemento(\\/|$)/;
if (legacy.test(location.pathname)) {
    location.replace(location.pathname.replace(legacy, "/") + location.search + location.hash);
}`;

export default defineConfig({
    base: "/",
    srcExclude: ["README.md"],
    head: [
        ["link", { rel: "icon", type: "image/svg+xml", href: "/elemento.svg" }],
        ["script", {}, legacyRedirect],
    ],
    title: "Elemento",
    description: "A Java library for building web UIs with GWT and J2CL",
    themeConfig: {
        logo: "/elemento.svg",
        nav: [
            { text: "Home", link: "/" },
            { text: "Guide", link: "/get-started" },
            { text: "API Docs", link: "/apidocs/" },
            {
                text: "Samples",
                items: [
                    { text: "Overview", link: "/samples" },
                    { text: "Todo (GWT)", link: "/samples/todo/gwt/" },
                    { text: "Todo (J2CL)", link: "/samples/todo/j2cl/" },
                    { text: "Flow", link: "/samples/flow/" },
                    { text: "Router", link: "/samples/music/" },
                    { text: "I18n (GWT)", link: "/samples/i18n/gwt/" },
                    { text: "I18n (J2CL)", link: "/samples/i18n/j2cl/" },
                ],
            },
        ],
        sidebar: [
            {
                text: "Guide",
                items: [
                    { text: "Get Started", link: "/get-started" },
                    { text: "Builder API", link: "/builder-api" },
                    { text: "Event Handlers", link: "/event-handlers" },
                    { text: "Typesafe CSS Selectors", link: "/selectors" },
                    { text: "Custom Elements", link: "/custom-elements" },
                    { text: "Attach and Detach Handlers", link: "/attach-detach" },
                    { text: "Iterators / Iterables / Streams", link: "/iterators" },
                    { text: "Manipulate the DOM Tree", link: "/dom" },
                    { text: "Router", link: "/router" },
                    { text: "Flow", link: "/flow" },
                    { text: "Logger", link: "/logger" },
                    { text: "Internationalization", link: "/intl" },
                    { text: "Message Bundles", link: "/i18n" },
                    { text: "Sanitize HTML", link: "/safehtml" },
                    { text: "SVG", link: "/svg" },
                    { text: "MathML", link: "/mathml" },
                    { text: "Samples", link: "/samples" },
                ],
            },
        ],
        socialLinks: [{ icon: "github", link: "https://github.com/elemento-java/elemento" }],
    },
});