import HeadVideo from "./HeadVideo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/* Page header for inner pages. With `video`, the title sits on a looping field video under a deep green tint. */
export default function PageHead({ eyebrow, title, lede, video, crumb, children }: { eyebrow: string; title: string; lede?: string; video?: string; crumb?: { name: string; path: string }; children?: React.ReactNode }) {
  if (video) {
    return (
      <header className="relative isolate overflow-hidden bg-[#04261a] text-white -mt-20 pt-20">
        <HeadVideo name={video} />
        {/* green colour tone: strong on the text side, lighter on the far side */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(4,38,26,.94)_0%,rgba(6,74,46,.86)_45%,rgba(11,107,67,.55)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b6b43] mix-blend-color opacity-60" />
        <div className="w py-20 md:py-28 lg:py-32">
          {crumb && <div className="mb-8"><Breadcrumbs {...crumb} light /></div>}
          <p className="eyebrow !text-lime">{eyebrow}</p>
          <h1 className="display mt-4 max-w-[17ch] text-white">{title}</h1>
          {lede && <p className="lede mt-5 !text-[#d6f1e1]">{lede}</p>}
        </div>
      </header>
    );
  }
  return (
    <header className="relative bg-alt border-b border-line overflow-hidden">
      <div className={`w py-14 md:py-20 grid gap-10 ${children ? "md:grid-cols-[1.15fr_.85fr] md:items-end" : ""}`}>
        <div>
          {crumb && <div className="mb-6"><Breadcrumbs {...crumb} /></div>}
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-4 max-w-[16ch]">{title}</h1>
          {lede && <p className="lede mt-5">{lede}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
