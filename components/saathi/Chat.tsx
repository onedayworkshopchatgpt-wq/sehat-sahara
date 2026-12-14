"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SUGGESTIONS } from "@/lib/saathi-demo";
import LogoMark from "@/components/brand/LogoMark";

type Msg = { role: "user" | "assistant"; content: string; urgent?: boolean };

/* Small teal "spark" used on the ready-made question cards */
function Spark() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="text-[#1FA67A]">
      <path d="M12 2c.7 3.6 2 6 3.4 7.3C16.8 10.6 19 11.4 22 12c-3 .6-5.2 1.4-6.6 2.7C14 16 12.7 18.4 12 22c-.7-3.6-2-6-3.4-7.3C7.2 13.4 5 12.6 2 12c3-.6 5.2-1.4 6.6-2.7C10 8 11.3 5.6 12 2Z" fill="currentColor" />
    </svg>
  );
}

export default function Chat() {
  const t = useTranslations("saathi");
  const locale = useLocale();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [showPrompts, setShowPrompts] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const empty = msgs.length === 0;

  useEffect(() => { if (msgs.length) list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs]);

  async function ask(q: string) {
    const message = q.trim(); if (!message || busy) return;
    setErr(""); setBusy(true); setText(""); setShowPrompts(false);
    const history = msgs.slice(-10).map(({ role, content }) => ({ role, content }));
    setMsgs(m => [...m, { role: "user", content: message }, { role: "assistant", content: "" }]);
    try {
      const r = await fetch("/api/saathi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message, locale, history }) });
      if (r.status === 429) throw new Error("limited");
      if (!r.ok || !r.body) throw new Error("fail");
      const urgent = r.headers.get("x-saathi-urgent") === "1";
      const reader = r.body.getReader(); const dec = new TextDecoder(); let acc = "";
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs(m => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: acc, urgent }; return c; });
      }
    } catch (e) {
      setMsgs(m => m.slice(0, -1));
      setErr(e instanceof Error && e.message === "limited" ? t("limited") : t("error"));
    } finally { setBusy(false); input.current?.focus(); }
  }

  const prompts = (
    <ul role="list" className="no-scrollbar flex gap-3 overflow-x-auto snap-x scroll-px-5 pb-2 pt-1 [&>li:first-child]:ms-5 [&>li:last-child]:me-5">
      {SUGGESTIONS.map(s => (
        <li key={s.label} className="snap-start shrink-0">
          <button type="button" onClick={() => ask(s.q)}
            className="w-[150px] h-full min-h-[112px] text-start rounded-2xl bg-card px-3.5 py-3 shadow-[0_6px_18px_rgba(16,60,40,.08)] border border-line/70 hover:border-[#1FA67A] transition-colors">
            <Spark />
            <span className="mt-2 block font-display font-bold text-[13px] text-tint">{s.label}</span>
            <span className="block text-[14px] leading-snug">{s.q}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative flex flex-col h-[min(82vh,780px)] min-h-[560px] rounded-[32px] border border-line bg-[light-dark(#fbfdfb,#0f1d16)] shadow-soft overflow-hidden">
      {/* soft teal glow behind the greeting, as in the design */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[320px] transition-opacity duration-500 ${empty ? "opacity-100" : "opacity-0"} [background:radial-gradient(60%_70%_at_50%_0%,light-dark(rgba(31,166,122,.16),rgba(31,166,122,.22)),transparent_70%)]`} />

      {/* Header */}
      <div className="relative flex items-center gap-3 px-5 py-4 border-b border-line/70">
        <LogoMark size={28} />
        <div className="me-auto leading-tight">
          <p className="font-display font-extrabold text-[18px]">Saathi<span className="text-[#1FA67A]">.AI</span></p>
          <p className="text-[12.5px] text-mute">by Sehat Sahara AI · {t("demoNote")}</p>
        </div>
        {!empty && (
          <button type="button" onClick={() => { setMsgs([]); setErr(""); }} aria-label={t("clear")} title={t("clear")}
            className="size-10 rounded-full bg-alt grid place-items-center hover:bg-line transition-colors">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
        )}
      </div>

      {/* Body */}
      <div ref={list} className="no-scrollbar relative flex-1 overflow-y-auto" role="log" aria-live="polite" aria-relevant="additions" aria-busy={busy}>
        {empty ? (
          <div className="h-full flex flex-col">
            <div className="px-6 pt-10 sm:pt-14 text-center">
              <p className="font-display text-[22px]"><span aria-hidden="true">👋</span> Hi, I&apos;m Saathi</p>
              <h2 className="mt-2 font-display font-extrabold text-[clamp(24px,3vw,30px)] leading-tight">How can I help you today?</h2>
              <p className="mt-3 mx-auto max-w-[36ch] text-mute italic">Here to help with private questions on TB, HIV, periods, stress and heat, in Roman Urdu.</p>
            </div>
            <div className="mt-auto pt-8 pb-3">
              <p className="px-6 mb-3 text-[13.5px] text-mute">Pick a ready question below, or simply type what&apos;s on your mind. I&apos;ll guide you from there.</p>
              {prompts}
            </div>
          </div>
        ) : (
          <div className="px-4 sm:px-6 py-6 space-y-4">
            <div className="max-w-[85%] w-fit rounded-2xl rounded-ss-md bg-card px-4 py-3 shadow-[0_6px_18px_rgba(16,60,40,.08)]">{t("welcome")}</div>
            {msgs.map((m, i) => m.role === "user" ? (
              <div key={i} className="ms-auto max-w-[85%] w-fit rounded-[22px] rounded-ee-md bg-[#0b5a3c] text-white px-4 py-2.5">{m.content}</div>
            ) : (
              <div key={i} className={`max-w-[85%] w-fit rounded-2xl rounded-ss-md px-4 py-3 shadow-[0_6px_18px_rgba(16,60,40,.08)] ${m.urgent ? "bg-[light-dark(#fdecea,#3a1916)] border border-[light-dark(#f2b8b5,#7a2e27)]" : "bg-card"}`}>
                {m.content || <span className="inline-flex gap-1 py-2" aria-label={t("thinking")}><i className="size-2 rounded-full bg-mute animate-pulse" /><i className="size-2 rounded-full bg-mute animate-pulse [animation-delay:.15s]" /><i className="size-2 rounded-full bg-mute animate-pulse [animation-delay:.3s]" /></span>}
                {m.urgent && m.content && <a href="tel:1122" className="mt-3 btn !min-h-11 !bg-[#c0392b] !text-white">Call 1122</a>}
              </div>
            ))}
            {err && <p role="alert" className="rounded-xl bg-[light-dark(#fdecea,#3a1916)] px-4 py-3 text-[15px]">{err}</p>}
          </div>
        )}
      </div>

      {/* Ready questions, opened with the + button during a chat */}
      {!empty && showPrompts && <div className="relative pt-3 pb-1 border-t border-line/70">{prompts}</div>}

      {/* Input */}
      <form className="relative px-4 sm:px-5 pt-3 pb-3" onSubmit={e => { e.preventDefault(); ask(text); }}>
        <div className="flex items-end gap-2 rounded-full border-[1.5px] border-[#1FA67A]/60 bg-card ps-2 pe-2 py-1.5 shadow-[0_4px_14px_rgba(31,166,122,.12)] focus-within:border-[#1FA67A] focus-within:ring-4 focus-within:ring-[#1FA67A]/15">
          <button type="button" onClick={() => setShowPrompts(v => !v)} aria-expanded={showPrompts} aria-label="Show ready questions"
            disabled={empty} className="size-10 shrink-0 rounded-full grid place-items-center hover:bg-alt disabled:opacity-40">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className={`transition-transform ${showPrompts ? "rotate-45" : ""}`}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
          <label htmlFor="saathi-input" className="sr-only">{t("placeholder")}</label>
          <textarea id="saathi-input" ref={input} rows={1} value={text} maxLength={800} placeholder={t("placeholder")}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(text); } }}
            className="no-scrollbar flex-1 resize-none bg-transparent py-2 text-[16.5px] outline-none focus-visible:outline-none max-h-32" />
          <button type="submit" disabled={busy || !text.trim()} aria-label={t("send")}
            className="size-10 shrink-0 rounded-full text-white grid place-items-center bg-[linear-gradient(135deg,#1FA67A,#0b5a3c)] shadow-[0_4px_10px_rgba(11,90,60,.35)] disabled:opacity-40">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" className="rtl:-scale-x-100"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <p className="mt-2 text-center text-[12.5px] text-mute">Saathi can make mistakes and does not diagnose. <a href="tel:1122" className="font-bold text-ink underline">{t("emergency")}</a></p>
      </form>
    </div>
  );
}
