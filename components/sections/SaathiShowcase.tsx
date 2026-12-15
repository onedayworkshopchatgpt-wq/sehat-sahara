import { Link } from "@/i18n/navigation";
import LogoMark from "@/components/brand/LogoMark";

/* Homepage feature: Saathi, the main service, shown as three phones (the layout of the reference design).
   The phones are a picture of the product; the real chat is on /saathi. */

const card = "shadow-[0_6px_18px_rgba(16,60,40,.10)]";

function Spark() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" className="text-[#1FA67A]">
      <path d="M12 2c.7 3.6 2 6 3.4 7.3C16.8 10.6 19 11.4 22 12c-3 .6-5.2 1.4-6.6 2.7C14 16 12.7 18.4 12 22c-.7-3.6-2-6-3.4-7.3C7.2 13.4 5 12.6 2 12c3-.6 5.2-1.4 6.6-2.7C10 8 11.3 5.6 12 2Z" fill="currentColor" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-1 text-[12px] font-semibold text-[#10201a]">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="16" height="10" viewBox="0 0 16 10"><rect x="0" y="6" width="3" height="4" rx="1" fill="currentColor" /><rect x="4.3" y="4" width="3" height="6" rx="1" fill="currentColor" /><rect x="8.6" y="2" width="3" height="8" rx="1" fill="currentColor" /><rect x="12.9" y="0" width="3" height="10" rx="1" fill="currentColor" /></svg>
        <svg width="14" height="10" viewBox="0 0 14 10"><path d="M7 9.5 4.6 7a3.4 3.4 0 0 1 4.8 0L7 9.5ZM2.4 4.8a6.5 6.5 0 0 1 9.2 0l-1.1 1.1a5 5 0 0 0-7 0L2.4 4.8ZM.2 2.6a9.6 9.6 0 0 1 13.6 0l-1.1 1.1a8 8 0 0 0-11.4 0L.2 2.6Z" fill="currentColor" /></svg>
        <svg width="22" height="11" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="3" fill="none" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="15" height="7" rx="1.6" fill="currentColor" /><rect x="19.5" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".5" /></svg>
      </span>
    </div>
  );
}

function Header({ close = true }: { close?: boolean }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2.5 border-b border-[#e3ece6]">
      <LogoMark size={20} />
      <span className="me-auto font-display font-extrabold text-[15px] text-[#10201a]">Saathi<span className="text-[#1FA67A]">.AI</span></span>
      {close && <span className="size-7 rounded-full bg-[#eef3ef] grid place-items-center"><svg width="10" height="10" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#10201a" strokeWidth="2.8" strokeLinecap="round" /></svg></span>}
    </div>
  );
}

function Input() {
  return (
    <div className="mx-3 mb-2 flex items-center gap-2 rounded-full border-[1.5px] border-[#1FA67A]/55 bg-white px-1.5 py-1">
      <span className="size-7 rounded-full grid place-items-center text-[#10201a]"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg></span>
      <span className="flex-1 text-[12px] text-[#7c8f86]">Apna sawal likhein…</span>
      <span className="size-7 rounded-full grid place-items-center text-white bg-[linear-gradient(135deg,#1FA67A,#0b5a3c)]"><svg width="11" height="11" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    </div>
  );
}

const Bot = ({ children }: { children: React.ReactNode }) => <div className={`max-w-[86%] rounded-2xl rounded-ss-md bg-white px-3 py-2 text-[11.5px] leading-snug text-[#10201a] ${card}`}>{children}</div>;
const User = ({ children }: { children: React.ReactNode }) => <div className="ms-auto max-w-[80%] w-fit rounded-[18px] rounded-ee-md bg-[#0b5a3c] px-3 py-2 text-[11.5px] leading-snug text-white">{children}</div>;

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[248px] h-[520px] shrink-0 rounded-[40px] bg-[#fbfdfb] border border-[#dfe9e3] shadow-[0_30px_60px_rgba(16,60,40,.16)] overflow-hidden flex flex-col ${className}`}>
      {children}
    </div>
  );
}

export default function SaathiShowcase() {
  return (
    <section className="relative overflow-hidden bg-[light-dark(#f4f8f3,#0d1a13)] border-b border-line" aria-labelledby="saathi-feature-title">
      {/* faint geometric lines, as in the reference */}
      <svg aria-hidden="true" className="absolute inset-0 w-full h-full opacity-[.55] dark:opacity-20" preserveAspectRatio="none" viewBox="0 0 1200 800">
        <g fill="none" strokeWidth="1.2" style={{ stroke: "var(--line)" }}>
          <path d="M0 220 L300 0 M300 0 L600 260 L900 0 M900 0 L1200 240 M0 560 L300 800 M600 260 L600 800 M900 800 L1200 520 M150 800 L150 420 L450 420 M750 420 L1050 420 L1050 800" />
        </g>
      </svg>

      <div className="w relative section">
        <div className="text-center max-w-[60ch] mx-auto">
          <p className="eyebrow inline-flex items-center gap-2"><span className="size-2 rounded-full bg-[#1FA67A]" />Our main service</p>
          <h2 id="saathi-feature-title" className="title mt-4">Meet Saathi, your private health companion</h2>
          <p className="lede mt-5 mx-auto">Ask about TB, HIV, periods, stress or heat in your own words. No sign up, no name, no judgement. Saathi explains clearly and tells you when to see a doctor.</p>
        </div>

        {/* Three phones: tilted on wide screens, the centre one alone on phones */}
        <div className="mt-14 flex justify-center items-center" aria-hidden="true">
          <Phone className="hidden md:flex -rotate-[7deg] translate-y-6 -me-1 opacity-95">
            <StatusBar /><Header />
            <div className="flex-1 flex flex-col justify-end gap-2.5 px-3 pb-3">
              <User>Assalam o Alaikum</User>
              <Bot>Wa Alaikum Assalam! <span aria-hidden="true">👋</span> Main Saathi hoon, aap ki sehat ki saathi. Jo poochna hai, befikr poochein.</Bot>
            </div>
            <Input />
          </Phone>

          <Phone className="relative z-10 md:-translate-y-4">
            <StatusBar />
            <div className="relative flex-1 flex flex-col">
              <div className="absolute inset-x-0 top-0 h-44 [background:radial-gradient(70%_80%_at_50%_0%,rgba(31,166,122,.20),transparent_70%)]" />
              <div className="relative px-4 pt-8 text-center">
                <p className="font-display text-[15px] text-[#10201a]"><span aria-hidden="true">👋</span> Hi, I&apos;m Saathi</p>
                <p className="mt-1 font-display font-extrabold text-[19px] leading-tight text-[#10201a]">How can I help you today?</p>
                <p className="mt-2 text-[11px] italic text-[#5b6f66]">Private answers on TB, HIV, periods and more, in Roman Urdu.</p>
              </div>
              <div className="mt-auto pb-2">
                <p className="px-4 mb-2 text-[10px] text-[#5b6f66]">Pick a ready question, or type your own.</p>
                <div className="flex gap-2 px-3">
                  {[["TB", "Do hafton se khansi hai?"], ["HIV", "Kya khana share karne se hota hai?"], ["Periods", "Kin baaton ka khayal rakhun?"]].map(([k, q]) => (
                    <div key={k} className={`flex-1 rounded-xl bg-white p-2 ${card}`}>
                      <Spark /><p className="mt-1 font-display font-bold text-[10px] text-[#0b6b43]">{k}</p><p className="text-[9.5px] leading-tight text-[#10201a]">{q}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Input />
            <p className="pb-3 text-center text-[9px] text-[#7c8f86]">Saathi can make mistakes and does not diagnose.</p>
          </Phone>

          <Phone className="hidden md:flex rotate-[7deg] translate-y-10 -ms-1 opacity-95">
            <StatusBar /><Header />
            <div className="flex-1 flex flex-col justify-end gap-2.5 px-3 pb-3">
              <Bot>Aap ko kis cheez ke baare mein jaanna hai? Alamaat, test ya kuch aur?</Bot>
              <User>Mujhe do hafton se khansi hai.</User>
              <Bot>Do hafte se zyada khansi ho to TB test karwana zaroori hai. TB ka ilaaj mumkin hai.</Bot>
              <User>Test kahan hota hai?</User>
              <Bot>Qareebi sarkari hospital ya TB markaz mein, aksar muft. Apni LHW se bhi pooch sakti hain.</Bot>
            </div>
            <Input />
          </Phone>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link href="/saathi" className="btn p !px-8">Talk to Saathi now</Link>
          <p className="text-[14.5px] text-mute">Free · Private · Emergency? Call <a href="tel:1122" className="font-bold text-ink underline">1122</a></p>
        </div>
      </div>
    </section>
  );
}
