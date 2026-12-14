import { getLocale } from "next-intl/server";

/* Wraps copy that has not been translated yet. On Sindhi (right-to-left) and Roman Urdu pages it marks
   the block as English and left-to-right, so punctuation and alignment render correctly and screen
   readers use an English voice. Remove the wrapper from a section once its copy is translated. */
export default async function EnglishOnly({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  if (locale === "en") return <>{children}</>;
  return <div dir="ltr" lang="en">{children}</div>;
}
