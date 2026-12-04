import { Instrument_Sans, Instrument_Serif } from "next/font/google";

// soomoo FONTS: swap the two families here to change the type everywhere.
// sans = body and buttons, serif = headings. Keep the `variable` names; the CSS reads them.
export const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
