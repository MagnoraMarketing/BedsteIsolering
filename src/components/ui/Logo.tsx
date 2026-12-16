import { site } from "@/config/site";

/** Logo: hus-ikon + firmanavn og undertitel fra /kunde.json. Farverne følger temaet (farver i kunde.json). */
export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  const long = site.name.length > 22;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="11" style={{ fill: light ? "rgba(255,255,255,0.12)" : "var(--color-forest-800)" }} />
        <path d="M9 21.5 20 12l11 9.5" fill="none" style={{ stroke: "var(--color-clay-300)" }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.5 20v9.5h15V20" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M16.5 24.5h7M16.5 27.5h7" style={{ stroke: "var(--color-forest-300)" }} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display font-semibold tracking-tight ${long ? "text-[16px]" : "text-[19px]"} ${light ? "text-white" : "text-forest-800"}`}>{site.name}</span>
        <span className={`mt-1.5 block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.16em] ${light ? "text-white/60" : "text-forest-500"}`}>{site.tagline}</span>
      </span>
    </span>
  );
}
