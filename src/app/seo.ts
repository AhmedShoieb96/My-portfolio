import type { Metadata, Viewport } from "next";
import { SITE, UI, type Lang } from "@/content";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export function meta(lang: Lang): Metadata {
  const path = lang === "ar" ? "/" : "/en";
  return {
    metadataBase: new URL(SITE.url),
    title: UI.title[lang],
    description: UI.metaDesc[lang],
    alternates: { canonical: path, languages: { ar: "/", en: "/en" } },
    openGraph: {
      title: UI.title[lang], description: UI.metaDesc[lang], url: path, siteName: UI.name[lang],
      locale: lang === "ar" ? "ar_EG" : "en_US", type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: UI.title[lang] }],
    },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  };
}
