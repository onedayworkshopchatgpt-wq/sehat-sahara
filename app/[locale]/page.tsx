import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/hero/Hero";
import Reveal from "@/components/ui/Reveal";
import Status from "@/components/ui/Status";
import CtaBand from "@/components/ui/CtaBand";
import LangNote from "@/components/ui/LangNote";
import EnglishOnly from "@/components/ui/EnglishOnly";
import SaathiShowcase from "@/components/sections/SaathiShowcase";

const CHIPS = ["Periods and puberty", "Reproductive health", "Mental wellbeing", "Heat and clean water", "Nutrition", "Preventive health"];

const STEPS = [
  { n: "01", h: "Ask in your own words", p: "Type a question in Roman Urdu, Sindhi or English. No sign up and no name." },
  { n: "02", h: "Get a plain answer", p: "Short, clear information written for people, not textbooks. Clinical review of the wording is in progress." },
  { n: "03", h: "Know your next step", p: "When something needs a doctor or a test, Saathi says so. In an emergency it points you to 1122." },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/", { description: SITE.description });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <LangNote />
      <EnglishOnly>
      <SaathiShowcase />

      {/* ABOUT: mission statement beside a real photo from a community session */}
      <section className="section" aria-labelledby="about-title">
        <div className="w grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">About Sehat Sahara AI</p>
            <h2 id="about-title" className="title mt-4 !text-[clamp(28px,3vw,42px)] [&>span]:lg:whitespace-nowrap">
              <span className="block">Health without shame.</span>
              <span className="block">Knowledge without barriers.</span>
              <span className="block text-tint">Care without judgement.</span>
            </h2>
            <p className="mt-5 font-display font-bold text-[19px]">Your health. Your questions. Your right to be heard.</p>
            <p className="mt-5 text-[18px] text-mute max-w-[56ch]">
              Sehat Sahara AI is a rural-focused, youth-led social health innovation initiative. We use artificial intelligence, local-language health education and community-based support to address health information inequality, HIV/AIDS and tuberculosis (TB) awareness, preventive healthcare and social stigma in underserved communities of Sindh, Pakistan.
            </p>
            <p className="mt-4 text-[18px] text-mute max-w-[56ch]">
              We are building a bridge between communities that are often left out of healthcare conversations and the knowledge, confidence and support they deserve.
            </p>
            <blockquote className="mt-7 border-s-4 border-g ps-5 max-w-[52ch]">
              <p className="text-[15px] text-mute">Our work begins with a simple belief:</p>
              <p className="mt-1 font-display font-bold text-[21px] leading-snug">No one should have to choose between protecting their dignity and seeking help for their health.</p>
            </blockquote>
            <Link href="/work" className="mt-7 inline-flex min-h-11 items-center font-display font-bold text-tint underline underline-offset-4">Read about our work</Link>
          </Reveal>
          <Reveal delay={.1}>
            <figure className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px]">
                <Image src="/media/community-session.jpg" alt="Women and girls sitting together in a circle in Sindh, listening to a facilitator during a community health session" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-[15px] text-mute">From our community work in Sindh. Children&apos;s faces are blurred to protect their privacy.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS: numbered steps on a tinted band, demo panel clearly labelled */}
      <section id="how" className="section bg-alt border-y border-line" aria-labelledby="how-title">
        <div className="w">
          <div className="max-w-[46ch]">
            <p className="eyebrow">How Saathi works</p>
            <h2 id="how-title" className="title mt-4">Three steps, no forms.</h2>
          </div>
          <ol className="mt-12 grid gap-px bg-line rounded-3xl overflow-hidden md:grid-cols-3" role="list">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * .08} className="bg-card p-8 md:p-10">
                <span className="font-display font-extrabold text-[44px] leading-none text-tint/30" aria-hidden="true">{s.n}</span>
                <h3 className="mt-6 font-display font-bold text-[22px]">{s.h}</h3>
                <p className="mt-2 text-mute">{s.p}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 lg:grid-cols-[.9fr_1.1fr] items-stretch">
            <Reveal className="rounded-3xl border-2 border-dashed border-[light-dark(#c9c0f0,#3b3360)] bg-card p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display font-bold text-lg">What a care result could look like</h3>
                <Status kind="demo" />
              </div>
              <div className="mt-5 rounded-2xl border border-line p-5" aria-label="Sample care listing, not a real service">
                <p className="font-display font-bold">Sample District Hospital, TB unit</p>
                <p className="text-mute text-[15px] mt-1">Example town · 4.2 km</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-[14px]" role="list">
                  <li className="rounded-full bg-alt px-3 py-1.5">Free TB test</li>
                  <li className="rounded-full bg-alt px-3 py-1.5">Woman doctor on Tuesdays</li>
                  <li className="rounded-full bg-alt px-3 py-1.5">Mon to Sat, 8am to 2pm</li>
                </ul>
              </div>
              <p className="mt-4 text-[14.5px] text-mute">This is sample data to show the idea. A verified directory of services is planned and will only list places we have checked.</p>
            </Reveal>
            <Reveal delay={.08} className="rounded-3xl bg-g text-white p-6 md:p-8 flex flex-col">
              <h3 className="font-display font-bold text-xl">Try it now</h3>
              <p className="mt-2 text-[#d6f1e1] max-w-[46ch]">Ask Saathi about TB, HIV, periods, stress or heat. Answers are educational and come from a small reviewed set while the full model is built.</p>
              <div className="mt-auto pt-8 flex flex-wrap items-center gap-4">
                <Link href="/saathi" className="btn wt">Open Saathi</Link>
                <p className="text-[14.5px] text-[#cfe9db]">Not a doctor. Emergency: <a href="tel:1122" className="font-bold underline">1122</a></p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TOPICS: two featured, the rest as chips */}
      <section className="section" aria-labelledby="topics-title">
        <div className="w">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Topics</p>
              <h2 id="topics-title" className="title mt-4 max-w-[18ch]">Where we start</h2>
            </div>
            <p className="text-mute max-w-[44ch]">TB and HIV come first because stigma keeps people from testing early, and both are treatable.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal className="group relative overflow-hidden rounded-[28px] min-h-[380px] flex">
              <Image src="/media/clip-0772.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04261a] via-[#04261a]/60 to-transparent" />
              <div className="relative mt-auto p-7 md:p-9 text-white">
                <h3 className="font-display font-extrabold text-[32px]">Tuberculosis</h3>
                <p className="mt-2 max-w-[42ch] text-[#d6f1e1]">A cough for more than two weeks is a reason to test. TB is curable, and testing is often free at government centres.</p>
              </div>
            </Reveal>
            <Reveal delay={.08} className="group relative overflow-hidden rounded-[28px] min-h-[380px] flex bg-[#0b3d22] text-white">
              <Image src="/media/women-talking.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04261a] via-[#04261a]/60 to-transparent" />
              <span className="absolute top-4 end-4 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-display font-semibold text-white/90">Illustrative image</span>
              <div className="relative mt-auto p-7 md:p-9">
                <h3 className="font-display font-extrabold text-[32px]">HIV and AIDS</h3>
                <p className="mt-2 max-w-[42ch] text-[#d6f1e1]">HIV does not spread by sharing food or a hug. Testing is confidential, and with treatment people live long, healthy lives.</p>
              </div>
            </Reveal>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2.5" role="list" aria-label="Other topics Saathi covers">
            {CHIPS.map(c => <li key={c} className="rounded-full border border-line bg-card px-4 py-2.5 font-display font-semibold text-[15px]">{c}</li>)}
          </ul>
        </div>
      </section>

      {/* LIVE vs PLANNED: honest status board */}
      <section className="section pt-0" aria-labelledby="status-title">
        <div className="w">
          <div className="rounded-[28px] border border-line overflow-hidden grid md:grid-cols-2">
            <div className="p-8 md:p-10 bg-card">
              <h2 id="status-title" className="font-display font-extrabold text-[26px] flex items-center gap-3 flex-wrap">What works today <Status kind="live" /></h2>
              <ul className="mt-6 space-y-4" role="list">
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full bg-g shrink-0" /><span>Saathi web chat with demo answers on TB, HIV, periods, stress, heat and privacy</span></li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full bg-g shrink-0" /><span>Website in English, with Roman Urdu and Sindhi menus</span></li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full bg-g shrink-0" /><span>Contact form for partners and volunteers</span></li>
              </ul>
            </div>
            <div className="p-8 md:p-10 bg-alt border-t md:border-t-0 md:border-s border-line">
              <h2 className="font-display font-extrabold text-[26px] flex items-center gap-3 flex-wrap">What comes next <Status kind="planned" /></h2>
              <ul className="mt-6 space-y-4" role="list">
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full border-2 border-[#b07a17] shrink-0" /><span>Full Saathi model with clinically reviewed answers</span></li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full border-2 border-[#b07a17] shrink-0" /><span>WhatsApp access and voice for people who prefer not to read</span></li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 rounded-full border-2 border-[#b07a17] shrink-0" /><span>Verified care directory and community health camps</span></li>
              </ul>
              <Link href="/approach" className="mt-7 inline-flex min-h-11 items-center font-display font-bold text-tint underline underline-offset-4">See the roadmap</Link>
            </div>
          </div>
        </div>
      </section>

      </EnglishOnly>
      <CtaBand />
    </>
  );
}
