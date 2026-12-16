/**
 * Tegnet illustration af et dansk murstenshus med snit gennem hulmur og loft.
 * Bruges som standard indtil kunden har egne fotos (se src/config/images.ts).
 */
type Focus = "both" | "wall" | "attic" | "none";

export function HouseScene({ focus = "both", className = "", title = "Illustration af et dansk murstenshus med isoleret hulmur og loft" }: { focus?: Focus; className?: string; title?: string }) {
  const showWall = focus === "both" || focus === "wall";
  const showAttic = focus === "both" || focus === "attic";
  return (
    <svg viewBox="0 0 640 480" role="img" aria-label={title} className={className}>
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef3ee" />
          <stop offset="1" stopColor="#f7efe2" />
        </linearGradient>
        <linearGradient id="hs-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9dbca9" />
          <stop offset="1" stopColor="#6f9a83" />
        </linearGradient>
        <linearGradient id="hs-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2f2c" />
          <stop offset="1" stopColor="#3b413d" />
        </linearGradient>
        <linearGradient id="hs-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe6bf" />
          <stop offset="1" stopColor="#f2c98a" />
        </linearGradient>
        <pattern id="hs-brick" width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="#b4592f" />
          <path d="M0 13.5h28M0 6.5h28M7 0v6.5M21 7v6.5" stroke="#d9a183" strokeWidth="1.1" opacity=".55" />
        </pattern>
        <pattern id="hs-tiles" width="18" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 9.5h18M9 0v9.5" stroke="#525a55" strokeWidth="1" opacity=".6" />
        </pattern>
        <pattern id="hs-insul" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#f3d58b" />
          <circle cx="3" cy="3" r="1.4" fill="#e2b75b" />
          <circle cx="8" cy="7" r="1.2" fill="#e8c26e" />
        </pattern>
        <filter id="hs-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#163024" floodOpacity=".18" />
        </filter>
      </defs>

      <rect width="640" height="480" fill="url(#hs-sky)" />
      <circle cx="520" cy="96" r="44" fill="#f6e4d8" />
      <circle cx="520" cy="96" r="28" fill="#f1cfb5" />

      {/* baggrundstræer */}
      <g fill="#c7dace">
        <ellipse cx="78" cy="300" rx="56" ry="74" />
        <ellipse cx="590" cy="300" rx="48" ry="66" />
      </g>

      <path d="M0 372c120-26 250-30 330-24s210 20 310 6V480H0Z" fill="url(#hs-ground)" />

      <g filter="url(#hs-shadow)">
        {/* skorsten */}
        <rect x="392" y="128" width="26" height="60" fill="url(#hs-brick)" />
        <rect x="388" y="122" width="34" height="9" rx="2" fill="#2a2f2c" />
        {/* tag */}
        <path d="M128 216 320 112l192 104Z" fill="url(#hs-roof)" />
        <path d="M128 216 320 112l192 104Z" fill="url(#hs-tiles)" />
        <path d="M118 220 320 108l202 112" fill="none" stroke="#1b1d1a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* facade */}
        <rect x="140" y="216" width="360" height="160" fill="url(#hs-brick)" />
        <rect x="140" y="368" width="360" height="10" fill="#6b4a3a" />
        {/* vinduer */}
        {[170, 250, 392, 452].map((x) => (
          <g key={x}>
            <rect x={x} y="250" width="42" height="56" rx="2" fill="#fff" />
            <rect x={x + 4} y="254" width="34" height="48" fill="url(#hs-window)" />
            <path d={`M${x + 21} 254v48M${x + 4} 278h34`} stroke="#fff" strokeWidth="3" />
            <rect x={x - 3} y="306" width="48" height="5" rx="1" fill="#efe6d6" />
          </g>
        ))}
        {/* dør */}
        <rect x="318" y="284" width="46" height="92" rx="3" style={{ fill: "var(--color-forest-800)" }} />
        <rect x="324" y="292" width="34" height="34" rx="2" fill="url(#hs-window)" opacity=".85" />
        <circle cx="356" cy="338" r="2.6" fill="#e7a77c" />
        <rect x="310" y="376" width="62" height="6" rx="2" fill="#d4c5ac" />
      </g>

      {/* snit: hulmur */}
      {showWall && (
        <g>
          <rect x="140" y="216" width="40" height="160" fill="#fff" opacity=".0" />
          <path d="M140 216h14v160h-14z" fill="url(#hs-brick)" />
          <path d="M154 216h12v160h-12z" fill="url(#hs-insul)" />
          <path d="M166 216h14v160h-14z" fill="#d9c7b3" />
          <path d="M140 216h40v160h-40z" fill="none" style={{ stroke: "var(--color-forest-800)" }} strokeWidth="1.5" strokeDasharray="4 3" />
          <g transform="translate(36 232)">
            <rect width="92" height="30" rx="15" style={{ fill: "var(--color-forest-800)" }} />
            <text x="46" y="20" textAnchor="middle" fontFamily="var(--font-inter), sans-serif" fontSize="13" fontWeight="600" fill="#fff">Hulmur</text>
          </g>
          <path d="M128 247h26" style={{ stroke: "var(--color-forest-800)" }} strokeWidth="1.5" />
          <circle cx="158" cy="247" r="4" style={{ fill: "var(--color-clay-500)" }} stroke="#fff" strokeWidth="1.5" />
        </g>
      )}

      {/* snit: loft */}
      {showAttic && (
        <g>
          <path d="M176 206h288l-20-11H196Z" fill="url(#hs-insul)" />
          <path d="M176 206h288" style={{ stroke: "var(--color-forest-800)" }} strokeWidth="1.5" strokeDasharray="4 3" />
          <g transform="translate(478 168)">
            <rect width="80" height="30" rx="15" style={{ fill: "var(--color-forest-800)" }} />
            <text x="40" y="20" textAnchor="middle" fontFamily="var(--font-inter), sans-serif" fontSize="13" fontWeight="600" fill="#fff">Loft</text>
          </g>
          <path d="M478 183h-22l-10 14" fill="none" style={{ stroke: "var(--color-forest-800)" }} strokeWidth="1.5" />
          <circle cx="444" cy="200" r="4" style={{ fill: "var(--color-clay-500)" }} stroke="#fff" strokeWidth="1.5" />
        </g>
      )}

      {/* forgrundsbuske */}
      <g fill="#366450">
        <ellipse cx="128" cy="380" rx="34" ry="20" />
        <ellipse cx="520" cy="382" rx="40" ry="22" />
      </g>
      <g fill="#4a7c64">
        <ellipse cx="150" cy="384" rx="22" ry="14" />
        <ellipse cx="490" cy="388" rx="26" ry="14" />
      </g>
    </svg>
  );
}
