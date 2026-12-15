import localFont from "next/font/local";

/* Self-hosted from @fontsource packages: no request to Google at runtime. */
export const hanken = localFont({
  variable: "--font-hanken", display: "swap",
  src: [
    { path: "../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-800-normal.woff2", weight: "800" },
  ],
});
export const atkinson = localFont({
  variable: "--font-atkinson", display: "swap",
  src: [
    { path: "../node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2", weight: "700" },
  ],
});
