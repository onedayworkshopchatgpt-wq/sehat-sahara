import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/* Every public page. Bump UPDATED when page content changes; a date that moves on every build gets ignored by Google. */
const UPDATED = new Date("2026-12-15");
const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/saathi", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/community", priority: 0.8, changeFrequency: "monthly" },
  { path: "/approach", priority: 0.8, changeFrequency: "monthly" },
  { path: "/partner", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(p => ({ url: `${SITE.url}${p.path}`, lastModified: UPDATED, changeFrequency: p.changeFrequency, priority: p.priority }));
}
