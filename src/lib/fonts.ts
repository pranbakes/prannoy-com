import localFont from "next/font/local";

// Both fonts live in src/fonts, so a build never waits on Google. It used
// to: Google sometimes returns font addresses that Next.js 15 can't read,
// and that fails the whole deploy (vercel/next.js#99114). The files hold the
// Latin and Latin Extended characters, under the Open Font License.

// Poems, essays, anything in Prannoy's own voice.
export const ebGaramond = localFont({
  variable: "--font-eb-garamond",
  src: [
    { path: "../fonts/EBGaramond.woff2", weight: "400 500", style: "normal" },
    {
      path: "../fonts/EBGaramond-Italic.woff2",
      weight: "400 500",
      style: "italic",
    },
  ],
  adjustFontFallback: "Times New Roman",
});

// Labels, dates, navigation. "Anek" means "many"; Ek Type drew it alongside
// nine Indian scripts, Malayalam included.
export const anekLatin = localFont({
  variable: "--font-anek-latin",
  src: [{ path: "../fonts/AnekLatin.woff2", weight: "400 600" }],
});
