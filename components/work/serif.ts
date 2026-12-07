// Instrument Serif, the display face of the long-form study pages (titles
// and section headings). Loaded here instead of in the root layout so only
// the pages that set a serif heading download it. Put `serif.variable` on a
// wrapper, then use the `font-serif` utility inside it.

import { Instrument_Serif } from "next/font/google";

export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-serif",
});
