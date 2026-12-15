import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Chat from "@/components/saathi/Chat";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/saathi", { title: "Meet Saathi AI", description: "Ask Saathi privately about TB, HIV, periods, stress or heat. Educational information, not a diagnosis. Emergency: 1122." });
}

/* Shown on the page and marked up as FAQPage. Keep the two in step: Google only uses FAQs people can see. */
const FAQ = [
  { q: "How does Saathi work?", a: "Type a question in Roman Urdu, Sindhi or English. Saathi replies with short, plain health information and tells you when to see a doctor or get a test. It is free and needs no sign up." },
  { q: "Is my chat with Saathi private?", a: "Yes. Saathi does not ask for your name, the demo does not save your chat, and we never sell health data. Our Privacy Policy explains what we collect and why." },
  { q: "How long should a cough last before a TB test?", a: "A cough for more than two weeks, especially with fever, night sweats or weight loss, is a reason to get tested for TB. TB is curable, and testing is often free at government centres." },
  { q: "Can HIV spread by sharing food or a hug?", a: "No. HIV does not spread by sharing food, shaking hands, hugging or mosquito bites. It spreads through blood, unprotected sex, shared needles, or from mother to baby. Testing is confidential." },
  { q: "Can Saathi diagnose me?", a: "No. Saathi gives educational information only. It cannot diagnose, prescribe or replace a test. In an emergency in Pakistan, call 1122." },
];

export default async function SaathiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations("saathi");
  return (
    <>
    <section className="bg-alt border-b border-line">
      <div className="w py-10 md:py-14 grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="mb-5"><Breadcrumbs name="Meet Saathi AI" path="/saathi" /></div>
          <p className="eyebrow">Saathi</p>
          <h1 className="display mt-3 !text-[clamp(34px,4.2vw,54px)]">{t("title")}</h1>
          <p className="lede mt-4">{t("intro")}</p>
          <ul role="list" className="mt-8 space-y-3 text-[16px]">
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />No name or sign up needed</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />The demo does not save your chat</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />Educational information; clinical review in progress</li>
          </ul>
          <div className="mt-8 rounded-2xl bg-[light-dark(#fdecea,#3a1916)] p-5">
            <p className="font-display font-bold">Saathi is not a doctor.</p>
            <p className="mt-1 text-[15.5px]">It cannot diagnose, prescribe or replace a test. If someone is in danger, call <a href="tel:1122" className="font-bold underline">1122</a> now.</p>
          </div>
          <p className="mt-6 text-[15px] text-mute">Read how we handle data in our <Link href="/privacy" className="underline text-tint font-bold">privacy policy</Link>.</p>
        </div>
        <div className="order-first lg:order-none"><Chat /></div>
      </div>
    </section>

    {/* FAQ: visible questions with matching FAQPage structured data */}
    <section className="section" aria-labelledby="saathi-faq-title">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 id="saathi-faq-title" className="title">Common questions about Saathi</h2>
          <p className="mt-4 text-mute text-[18px]">Short answers on how Saathi works, privacy, TB and HIV.</p>
        </div>
        <div className="border-t border-line">
          {FAQ.map(f => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex items-center justify-between gap-4 min-h-16 py-4 cursor-pointer list-none font-display font-bold text-[19px] [&::-webkit-details-marker]:hidden">
                <h3 className="text-[19px]">{f.q}</h3>
                <span aria-hidden="true" className="shrink-0 size-9 rounded-full border border-line inline-flex items-center justify-center transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="pb-6 -mt-1 text-mute max-w-[60ch]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
