import localFont from "next/font/local";

export const geist = localFont({
  src: "../../shared/assets/fonts/geist-variable.woff2",
  variable: "--font-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const geistMono = localFont({
  src: "../../shared/assets/fonts/geist-mono-variable.woff2",
  variable: "--font-mono",
  weight: "100 900",
  style: "normal",
  display: "swap",
});
