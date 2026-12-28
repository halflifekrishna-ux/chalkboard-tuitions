import localFont from "next/font/local";

/**
 * The site's typefaces, stored in this repository (src/assets/fonts/web).
 *
 * They used to be downloaded from Google on every build, and an odd reply from
 * Google failed a production deploy (29 Dec 2026). These are the same files
 * Google serves, so nothing looks different.
 *
 * Each face has two files, as on Google: the basic letters, and an "ext" file
 * with the rupee sign and accented letters that loads only on pages that use
 * them. tailwind.config.js lists the ext name first, because next/font adds a
 * fallback font right after the basic one that would otherwise claim the rupee sign.
 * Only the ext files get a unicode-range: next/font copies it onto the fallback
 * font too, which would then stop drawing signs such as the right arrow.
 */
export const playfair = localFont({
  src: [
    { path: "../assets/fonts/web/playfair-display-latin.woff2", weight: "400" },
    { path: "../assets/fonts/web/playfair-display-latin.woff2", weight: "700" },
    { path: "../assets/fonts/web/playfair-display-latin.woff2", weight: "900" },
  ],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const playfairExt = localFont({
  src: [
    { path: "../assets/fonts/web/playfair-display-latin-ext.woff2", weight: "400" },
    { path: "../assets/fonts/web/playfair-display-latin-ext.woff2", weight: "700" },
    { path: "../assets/fonts/web/playfair-display-latin-ext.woff2", weight: "900" },
  ],
  variable: "--font-playfair-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

export const dmSans = localFont({
  src: [
    { path: "../assets/fonts/web/dm-sans-latin.woff2", weight: "300" },
    { path: "../assets/fonts/web/dm-sans-latin.woff2", weight: "400" },
    { path: "../assets/fonts/web/dm-sans-latin.woff2", weight: "500" },
    { path: "../assets/fonts/web/dm-sans-latin.woff2", weight: "600" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const dmSansExt = localFont({
  src: [
    { path: "../assets/fonts/web/dm-sans-latin-ext.woff2", weight: "300" },
    { path: "../assets/fonts/web/dm-sans-latin-ext.woff2", weight: "400" },
    { path: "../assets/fonts/web/dm-sans-latin-ext.woff2", weight: "500" },
    { path: "../assets/fonts/web/dm-sans-latin-ext.woff2", weight: "600" },
  ],
  variable: "--font-dm-sans-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

// Only the Tuitions page uses this face. Not preloaded, so other pages stop
// paying for it on first paint; Tuitions still loads it when it's used.
export const specialElite = localFont({
  src: "../assets/fonts/web/special-elite-latin.woff2",
  weight: "400",
  variable: "--font-special-elite",
  display: "swap",
  preload: false,
});

export const specialEliteExt = localFont({
  src: "../assets/fonts/web/special-elite-latin-ext.woff2",
  weight: "400",
  variable: "--font-special-elite-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});
