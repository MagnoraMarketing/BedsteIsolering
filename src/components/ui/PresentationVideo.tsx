import { site } from "@/config/site";

/** Præsentationsvideo om fordelene ved isolering (uden overskrift). Vises kun, når kunde.json → praesentationsvideo er udfyldt. */
export function PresentationVideo({ className = "" }: { className?: string }) {
  if (!site.video) return null;
  return (
    <video
      className={`aspect-video w-full rounded-3xl bg-forest-900 shadow-xl ${className}`}
      controls
      playsInline
      preload="none"
      poster={site.video.poster}
      aria-label="Præsentationsvideo: derfor kan det betale sig at isolere"
    >
      <source src={site.video.mp4} type="video/mp4" />
    </video>
  );
}
