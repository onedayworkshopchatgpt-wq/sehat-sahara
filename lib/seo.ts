import type { Metadata } from "next";
import { SITE } from "./site";

export const HOME_TITLE = "Sehat Sahara AI — Private Health Companion for Rural Sindh";

/* Per-page metadata: self-referencing canonical and Open Graph pointing at this exact page. */
export function pageMeta(_locale: string, path: string, { title, description }: { title?: string; description: string }): Metadata {
  const full = title ? `${title} | ${SITE.name}` : HOME_TITLE;
  return {
    title: title ? title : { absolute: HOME_TITLE },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", siteName: SITE.name, url: path, title: full, description, locale: "en_PK",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
