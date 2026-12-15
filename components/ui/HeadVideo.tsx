"use client";
import { useEffect, useRef } from "react";

/* Silent looping background video for page headers. Shows only the still image for people who ask for reduced motion. */
export default function HeadVideo({ name }: { name: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.pause(); el.removeAttribute("autoplay"); }
  }, []);
  return (
    <video ref={v} className="absolute inset-0 -z-20 w-full h-full object-cover" poster={`/media/head-${name}.jpg`}
      autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
      <source src={`/media/head-${name}.mp4`} type="video/mp4" />
    </video>
  );
}
