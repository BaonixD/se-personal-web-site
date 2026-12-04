import type { Metadata } from "next";
import { profile } from "@/entities/profile";
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  openGraph: {
    title: `${profile.name}`,
    description: profile.description,
    url: profile.url,
    siteName: `${profile.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${profile.name}`,
    card: "summary_large_image",
  },
};
