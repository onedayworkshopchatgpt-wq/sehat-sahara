import { siFacebook, siInstagram, siX, siYoutube } from "simple-icons";
import { SITE } from "@/lib/site";

/* LinkedIn is not in simple-icons, so it is drawn here */
const linkedin = "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z";

const ICONS: { key: keyof typeof SITE.socialLinks; label: string; path: string }[] = [
  { key: "facebook", label: "Facebook", path: siFacebook.path },
  { key: "instagram", label: "Instagram", path: siInstagram.path },
  { key: "linkedin", label: "LinkedIn", path: linkedin },
  { key: "x", label: "X (Twitter)", path: siX.path },
  { key: "youtube", label: "YouTube", path: siYoutube.path },
];

/* Footer social icons. An icon links out once its URL is filled in lib/site.ts; until then it shows as "coming soon". */
export default function SocialIcons() {
  return (
    <ul role="list" className="mt-6 flex flex-wrap gap-2.5" aria-label="Sehat Sahara AI on social media">
      {ICONS.map(({ key, label, path }) => {
        const url = SITE.socialLinks[key];
        const icon = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>;
        const cls = "size-11 rounded-full grid place-items-center border border-white/20 text-white/85 transition-colors";
        return (
          <li key={key}>
            {url
              ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={`${cls} hover:bg-white hover:text-[#04261a]`}>{icon}</a>
              : <span role="img" aria-label={`${label}: coming soon`} title={`${label}: coming soon`} className={`${cls} opacity-60`}>{icon}</span>}
          </li>
        );
      })}
    </ul>
  );
}
