import { EB_Garamond, Anek_Latin } from "next/font/google";

// Poems, essays, anything in Prannoy's own voice.
export const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

// Labels, dates, navigation. "Anek" means "many"; Ek Type drew it alongside
// nine Indian scripts, Malayalam included.
export const anekLatin = Anek_Latin({
  variable: "--font-anek-latin",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});
