import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/ui/PageHead";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import Status from "@/components/ui/Status";
import ContactForm from "@/components/sections/ContactForm";
import { SITE } from "@/lib/site";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/partner", { title: "Partner With Us", description: "Fund or partner with Sehat Sahara AI: Saathi, Sindhi-language health content, and community health camps. Contact our team." });
}

const AREAS = [
  { n: "01", h: "Development and responsible deployment of Saathi AI", img: "/media/women-phones.jpg", alt: "Women reading health information on their phones", tag: "pilot" as const },
  { n: "02", h: "Sindhi-language health content and accessibility", img: "/media/community-session.jpg", alt: "A community health session with women in Sindh", tag: "planned" as const },
  { n: "03", h: "Rural women's and adolescent health education", img: "/media/women-health-session.jpg", alt: "Women in a menstrual health session", tag: "planned" as const },
  { n: "04", h: "Community health camps and professional referral partnerships", img: "/media/clip-0776.jpg", alt: "A woman doctor seeing women patients at a hospital in Sindh", tag: "planned" as const },
  { n: "05", h: "HIV and TB awareness and stigma-reduction initiatives", img: "/media/clip-0773.jpg", alt: "A health worker reviewing a chest X-ray", tag: "planned" as const },
  { n: "06", h: "Monitoring, evaluation and health impact research", img: "/media/research-interview.jpg", alt: "A researcher with a tablet interviewing a woman outside her home (illustrative image)", illus: true, tag: "planned" as const },
];

const WHY = [
  ["Local ownership", "Our work begins with the realities of rural communities in Sindh."],
  ["Technology for inclusion", "AI is used to reduce information barriers, not to replace human healthcare."],
  ["Women-centred design", "Women and girls are active participants in shaping health knowledge and access."],
  ["Stigma-sensitive innovation", "We address social barriers that conventional information campaigns may overlook."],
  ["Scalable model", "The combination of digital access, local-language learning and community health camps can be adapted to other underserved regions."],
  ["Partnership-led delivery", "We aim to work with health professionals, public institutions, research partners and community organisations."],
];

const FAQ: { q: string; a: string; s: "live" | "planned" | "pilot" | "demo" }[] = [
  { q: "Is Saathi available today?", a: "Yes, as a web chat with demo answers on a small set of topics. The full model with clinically reviewed answers is in development.", s: "demo" },
  { q: "Is Saathi on WhatsApp?", a: "Not yet. WhatsApp access is planned after the web version is reviewed.", s: "planned" },
  { q: "Have you run health camps?", a: "No. Camps are planned with qualified providers. We will not announce one until a provider has confirmed.", s: "planned" },
  { q: "Who reviews the health content?", a: "Clinical review of Saathi's answers is in progress. We will name our reviewer here once they have agreed to be listed.", s: "pilot" },
  { q: "Can I volunteer?", a: "Yes. Use the form below and choose Volunteering. We especially need Sindhi speakers, health workers and researchers.", s: "live" },
];

export default async function Partner({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (
    <>
      <PageHead crumb={{ name: "Partner With Us", path: "/partner" }} video="partner" eyebrow="Partner With Us" title="Invest in a Different Approach to Community Health." lede="Sehat Sahara AI offers partners an opportunity to support a locally rooted health innovation model that combines technology, preventive education and community trust." />

      {/* INVESTMENT AREAS: six photo cards */}
      <section className="section" aria-labelledby="inv-title">
        <div className="w">
          <h2 id="inv-title" className="title">Areas where we welcome investment</h2>
          <ol role="list" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a, i) => (
              <Reveal as="li" key={a.n} delay={(i % 3) * .08} className="group rounded-[28px] border border-line bg-card overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={a.img} alt={a.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="absolute top-3 start-3"><Status kind={a.tag} /></span>
                  {"illus" in a && a.illus && <span className="absolute bottom-3 end-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-display font-semibold text-white/90">Illustrative image</span>}
                </div>
                <div className="p-6 md:p-7 flex gap-4 items-start">
                  <span className="font-display font-extrabold text-[34px] leading-none text-tint/70" aria-hidden="true">{a.n}</span>
                  <h3 className="font-display font-extrabold text-[20px] leading-snug">{a.h}</h3>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY: two-column split on tint */}
      <section className="section bg-alt border-y border-line" aria-labelledby="why-title">
        <div className="w grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <h2 id="why-title" className="title">Why our approach matters to funders</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WHY.map(([h, p]) => <div key={h} className="border-s-2 border-g ps-5"><dt className="font-display font-bold text-[19px]">{h}</dt><dd className="mt-1 text-mute">{p}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* FAQ: native details with status tags, plus matching FAQPage structured data */}
      <section className="section" aria-labelledby="faq-title">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="faq-title" className="title">Questions partners ask</h2>
            <p className="mt-4 text-mute text-[18px]">Each answer shows whether something is live today or still planned.</p>
          </div>
          <div className="border-t border-line">
            {FAQ.map(f => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-4 min-h-16 py-4 cursor-pointer list-none font-display font-bold text-[19px] [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span aria-hidden="true" className="shrink-0 size-9 rounded-full border border-line inline-flex items-center justify-center transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <div className="pb-6 -mt-1"><Status kind={f.s} /><p className="mt-3 text-mute max-w-[60ch]">{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section bg-alt border-t border-line" aria-labelledby="contact-title">
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="contact-title" className="title">Talk to our team</h2>
            <p className="mt-4 text-mute text-[18px] max-w-[40ch]">Tell us a little about you and how you&apos;d like to work together. We reply by email.</p>
            {SITE.email && <p className="mt-6">Or write to <a className="font-bold text-tint underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
            {SITE.whatsapp && <p className="mt-2">WhatsApp: <a className="font-bold text-tint underline underline-offset-4" href={`https://wa.me/${SITE.whatsapp}`}>+{SITE.whatsapp}</a></p>}
            <p className="mt-8 rounded-2xl border border-line bg-card p-5 text-[15.5px]"><b>Need health help?</b> This form is for partnerships. For health questions, <Link href="/saathi" className="font-bold text-tint underline">ask Saathi</Link>. In an emergency call <a href="tel:1122" className="font-bold underline">1122</a>.</p>
          </div>
          <div className="relative rounded-[28px] bg-card border border-line p-6 md:p-9"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
