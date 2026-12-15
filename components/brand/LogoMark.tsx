/* Sehat Sahara AI logo mark: the pixel heart. A heart of rounded pixels with a medical cross at its
   centre and a saffron "AI pixel" spark at the top right.
   tone="auto"  : dark pixels on light backgrounds, white pixels in dark mode (follows the theme)
   tone="white" : white pixels with a mint cross, for green or dark backgrounds */
const BODY: [number, number][] = [[1,1],[2,1],[6,1],[7,1],[0,2],[1,2],[2,2],[3,2],[5,2],[6,2],[7,2],[8,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[0,4],[1,4],[2,4],[3,4],[5,4],[6,4],[7,4],[8,4],[1,5],[2,5],[6,5],[7,5],[2,6],[3,6],[5,6],[6,6],[3,7],[4,7],[5,7],[4,8]];
const CROSS: [number, number][] = [[4,4],[3,5],[4,5],[5,5],[4,6]];
const SPARK: [number, number] = [9, 0];

export default function LogoMark({ tone = "auto", size = 34, className = "" }: { tone?: "auto" | "white"; size?: number; className?: string }) {
  const ink = tone === "white" ? "logo-ink-white" : "logo-ink";
  const cross = tone === "white" ? "logo-cross-white" : "logo-cross";
  const px = ([x, y]: [number, number], cls: string) => <rect key={`${x}-${y}`} x={x * 10 + .8} y={y * 10 + .8} width="8.4" height="8.4" rx="1.6" className={cls} />;
  return (
    <svg width={size} height={size * .9} viewBox="0 0 100 90" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      {BODY.map(p => px(p, ink))}
      {CROSS.map(p => px(p, cross))}
      {px(SPARK, "logo-spark")}
    </svg>
  );
}

/* The "AI" badge from the wordmark: green tile with white letters (inverted on green backgrounds) */
export function AiBadge({ onGreen = false }: { onGreen?: boolean }) {
  return <span className={`ms-1.5 inline-flex items-center rounded-[7px] px-1.5 py-px text-[0.82em] leading-tight font-extrabold ${onGreen ? "bg-white text-[#14805c]" : "bg-[#14805c] text-white"}`}>AI</span>;
}
