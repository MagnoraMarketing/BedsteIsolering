/**
 * Leverandør-label ("Udviklet af MagnoraMarketing").
 * Fjernes, når kunden har betalt: sæt MAGNORA_LABEL="off" i Vercel og redeploy.
 */
export function MagnoraLabel() {
  if ((process.env.MAGNORA_LABEL ?? "on").toLowerCase() === "off") return null;
  return (
    <div className="bg-forest-950 text-center text-[13px] text-white/80">
      <a
        href="https://magnoramarketing.dk"
        target="_blank"
        rel="noopener"
        className="inline-flex items-center gap-2 px-4 py-1.5 hover:text-white"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-clay-500" aria-hidden />
        Hjemmeside udviklet af <strong className="font-semibold text-white">MagnoraMarketing</strong>
      </a>
    </div>
  );
}
