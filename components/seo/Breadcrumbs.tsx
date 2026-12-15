import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";
import JsonLd from "./JsonLd";

/* Visible breadcrumb trail (Home › Page) plus matching BreadcrumbList structured data. */
export default function Breadcrumbs({ name, path, light = false }: { name: string; path: string; light?: boolean }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE.url}${path}` },
    ],
  };
  return (
    <nav aria-label="Breadcrumb" className={`text-[14px] ${light ? "text-white/80" : "text-mute"}`}>
      <JsonLd data={data} />
      <ol className="flex items-center gap-2" role="list">
        <li><Link href="/" className={`underline-offset-4 hover:underline ${light ? "hover:text-white" : "hover:text-ink"}`}>Home</Link></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" className={light ? "text-white" : "text-ink"}>{name}</li>
      </ol>
    </nav>
  );
}
