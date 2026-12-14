import type { Metadata } from "next";
import { SITE } from "./site";
import { routing, type Locale } from "@/i18n/routing";

/* URL prefix per locale; must match i18n/routing.ts */
const PREFIX: Record<Locale, string> = { en: "", "ur-Latn": "/roman", sd: "/sd" };
const OG_LOCALE: Record<Locale, string> = { en: "en_PK", "ur-Latn": "ur_PK", sd: "sd_PK" };
const DEFAULT_TITLE = "Sehat Sahara AI · Saathi health companion for rural Sindh";

/* "/work" in Sindhi → "/sd/work"; "/" in English → "/" */
export const localePath = (locale: Locale, path: string) => `${PREFIX[locale]}${path === "/" ? "" : path}` || "/";

/* Per-page, per-language metadata: self-referencing canonical, hreflang for every language
   plus x-default, and Open Graph pointing at this exact page. */
export function pageMeta(locale: string, path: string, { title, description }: { title?: string; description: string }): Metadata {
  const l = (routing.locales as readonly string[]).includes(locale) ? (locale as Locale) : routing.defaultLocale;
  const url = localePath(l, path);
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map(x => [x, localePath(x, path)]));
  languages["x-default"] = localePath(routing.defaultLocale, path);
  const full = title ? `${title} · ${SITE.name}` : DEFAULT_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website", siteName: SITE.name, url, title: full, description, locale: OG_LOCALE[l],
      alternateLocale: routing.locales.filter(x => x !== l).map(x => OG_LOCALE[x]),
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
