import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";

// Alexandria's geometric Arabic and Latin echo the logo wordmark.
const display = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap",
});

const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const fontVariables = `${display.variable} ${body.variable}`;
