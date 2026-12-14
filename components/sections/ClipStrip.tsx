"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import FieldVideo from "@/components/ui/FieldVideo";

const CLIPS: [string, string][] = [
  ["0782", "A grandmother brought in by wheelchair"], ["0784", "The long walk from the gate"], ["0788", "Waiting in the shade"],
  ["0785", "Families wait in the heat"], ["0766", "A crowded waiting hall"], ["0769", "Registration slip in hand"],
  ["0767", "Front desk registration"], ["0776", "A woman doctor sees women patients"], ["0775", "Waiting to be called"],
  ["0772", "Digital X-ray for TB screening"], ["0773", "Reviewing the scan"], ["0778", "Completing a referral"],
];

function Arrow({ dir, disabled, onClick, label }: { dir: -1 | 1; disabled: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label}
      className="size-12 rounded-full border border-line bg-card inline-flex items-center justify-center transition-colors hover:bg-g hover:text-white hover:border-g disabled:opacity-35 disabled:pointer-events-none">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="rtl:rotate-180">
        <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/* Sideways strip of field clips. The heading sits on the left, the arrows on the right of the same row. */
export default function ClipStrip({ title, lede, titleId }: { title: string; lede?: string; titleId: string }) {
  const strip = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = strip.current; if (!el) return;
    const x = Math.abs(el.scrollLeft);                       // RTL pages scroll with negative values
    setAtStart(x < 8);
    setAtEnd(x + el.clientWidth >= el.scrollWidth - 8);
  }, []);
  useEffect(() => {
    const el = strip.current; if (!el) return;
    update(); el.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  const step = (d: number) => {
    const el = strip.current; if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: d * rtl * el.clientWidth * .8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="w flex items-end justify-between gap-6">
        <div>
          <h2 id={titleId} className="title max-w-[22ch]">{title}</h2>
          {lede && <p className="mt-4 text-mute text-[18px] max-w-[56ch]">{lede}</p>}
        </div>
        <div className="hidden sm:flex gap-2 shrink-0">
          <Arrow dir={-1} disabled={atStart} onClick={() => step(-1)} label="Previous clips" />
          <Arrow dir={1} disabled={atEnd} onClick={() => step(1)} label="Next clips" />
        </div>
      </div>
      <ul ref={strip} role="list" tabIndex={0} aria-label="Field footage from Sindh, scroll sideways"
        onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}
        className="no-scrollbar mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-[max(18px,calc((100vw-1240px)/2+40px))] px-[max(18px,calc((100vw-1240px)/2+40px))]">
        {CLIPS.map(([id, c]) => (
          <li key={id} className="snap-start shrink-0 w-[72vw] sm:w-[300px]">
            <figure>
              <div className="aspect-[9/16] overflow-hidden rounded-[22px] bg-alt"><FieldVideo id={id} label={c} /></div>
              <figcaption className="mt-3 text-[15px] text-mute">{c}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {/* On phones the arrows sit centred under the strip, close to the thumb */}
      <div className="sm:hidden mt-5 flex justify-center gap-3">
        <Arrow dir={-1} disabled={atStart} onClick={() => step(-1)} label="Previous clips" />
        <Arrow dir={1} disabled={atEnd} onClick={() => step(1)} label="Next clips" />
      </div>
    </>
  );
}
