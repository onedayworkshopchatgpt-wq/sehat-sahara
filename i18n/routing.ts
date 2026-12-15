import { defineRouting } from "next-intl/routing";

/* The site is English only. Old /sd and /roman links are redirected in next.config.ts. */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
