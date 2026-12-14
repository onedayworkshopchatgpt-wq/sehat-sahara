import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PATHS = ["", "/work", "/community", "/approach", "/partner", "/saathi", "/privacy"];
/* Bump when page content changes; a date that moves on every build gets ignored by Google */
const UPDATED = new Date("2026-12-15");
const PREFIX = { en: "", "ur-Latn": "/roman", sd: "/sd" } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map(p => ({
    url: `${SITE.url}${p || "/"}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p === "/saathi" ? .9 : .7,
    alternates: { languages: { ...Object.fromEntries(Object.entries(PREFIX).map(([l, pre]) => [l, `${SITE.url}${pre}${p}` || SITE.url])), "x-default": `${SITE.url}${p || "/"}` } },
  }));
}
