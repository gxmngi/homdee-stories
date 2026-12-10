import { IBM_Plex_Sans_Thai_Looped, Noto_Serif_Thai } from "next/font/google";

export const ibmPlexSansThaiLooped = IBM_Plex_Sans_Thai_Looped({
  subsets: ["thai", "latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-sans-thai-looped",
  display: "swap",
  preload: true,
});

export const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500"],
  variable: "--font-noto-serif-thai",
  display: "swap",
  preload: true,
});

export const fontVariablesClass = `${ibmPlexSansThaiLooped.variable} ${notoSerifThai.variable}`;
