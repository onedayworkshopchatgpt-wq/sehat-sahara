/* Sehat Sahara AI logo mark, concept D "Sahara figure": a person with arms raised, held by two leaves
   like supporting hands, with a sprout for growth; the head is the saffron AI spark.
   tone="color" on light backgrounds, tone="white" on green or dark ones. */
export default function LogoMark({ tone = "color", size = 34, className = "" }: { tone?: "color" | "white"; size?: number; className?: string }) {
  const g = tone === "white" ? "#FFFFFF" : "#1FA67A";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path d="M34 112 C8 98 2 62 22 40 C18 64 24 90 34 112 Z" fill={g} />
      <path d="M86 112 C112 98 118 62 98 40 C102 64 96 90 86 112 Z" fill={g} />
      <path d="M20 36 C38 42 50 50 56 60 L50 106 C56 108 64 108 70 106 L64 60 C70 50 82 42 100 32 C86 36 72 42 60 50 C48 42 34 38 20 36 Z" fill={g} />
      <circle cx="60" cy="30" r="11" fill="#F2A93B" />
      <path d="M74 20 C74 10 82 4 92 4 C92 14 84 20 74 20 Z" fill={g} />
    </svg>
  );
}
