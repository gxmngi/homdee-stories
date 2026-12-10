import { IBM_Plex_Sans_Thai_Looped, Newsreader, Noto_Serif_Thai } from "next/font/google";

export const ibmPlexSansThaiLooped = IBM_Plex_Sans_Thai_Looped({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans-thai-looped",
  display: "swap",
  preload: true,
});

export const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-thai",
  display: "swap",
  preload: true,
});

export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  preload: true,
});

export const fontVariablesClass = `${ibmPlexSansThaiLooped.variable} ${notoSerifThai.variable} ${newsreader.variable}`;
