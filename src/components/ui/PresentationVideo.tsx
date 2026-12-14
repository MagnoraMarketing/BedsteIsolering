/** Præsentationsvideo om fordelene ved isolering (uden overskrift). */
export function PresentationVideo({ className = "" }: { className?: string }) {
  return (
    <video
      className={`aspect-video w-full rounded-3xl bg-forest-900 shadow-xl ${className}`}
      controls
      playsInline
      preload="none"
      poster="/video/fair-isolering-poster.jpg"
      aria-label="Præsentationsvideo: derfor kan det betale sig at isolere"
    >
      <source src="/video/fair-isolering.mp4" type="video/mp4" />
    </video>
  );
}
