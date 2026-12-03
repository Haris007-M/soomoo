import type { Metadata } from "next";
import { SITE_NAME } from "./site";

// One place that builds a page's search and social tags: title, description, keywords,
// canonical link, Open Graph and Twitter card. Paths are relative; layout.tsx sets metadataBase.
export function pageMeta({
  title,
  description,
  path,
  keywords,
  type = "website",
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} — ${SITE_NAME}`, description, ...(image ? { images: [image] } : {}) },
  };
}
