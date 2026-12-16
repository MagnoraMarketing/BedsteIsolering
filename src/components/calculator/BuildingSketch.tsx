/** Skitse af boligen tegnet ud fra BBR (etager, tagform, ydervæg). Bruges når der ikke er et foto. */
export function BuildingSketch({
  floors = 1,
  wallCode,
  roofCode,
  atticUtilized,
  basement,
  focusWall,
  focusAttic,
}: {
  floors?: number | null;
  wallCode?: string | null;
  roofCode?: string | null;
  atticUtilized?: boolean;
  basement?: boolean;
  focusWall?: boolean;
  focusAttic?: boolean;
}) {
  const f = Math.min(3, Math.max(1, floors || 1));
  const flat = roofCode === "1";
  const wood = wallCode === "5" || wallCode === "4";
  const light = wallCode === "3" || wallCode === "10" || wallCode === "8" || wallCode === "11";
  const wallFill = wood ? "url(#bs-wood)" : light ? "#c9cdc8" : wallCode === "2" ? "#e6dccb" : wallCode === "6" ? "#b9bab4" : "url(#bs-brick)";
  const floorH = 62;
  const bodyH = f * floorH;
  const baseY = 250;
  const topY = baseY - bodyH;
  const roofH = flat ? 10 : atticUtilized ? 92 : 70;
  const roofTint = roofCode === "5" ? "#9a4a2c" : roofCode === "7" ? "#b99a5e" : roofCode === "6" ? "#58605b" : "#3a403c";
  const x0 = 70;
  const x1 = 330;

  return (
    <svg viewBox="0 0 400 290" role="img" aria-label="Skitse af boligen ud fra BBR" className="h-full w-full">
      <defs>
        <pattern id="bs-brick" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#b4592f" />
          <path d="M0 9.5h20M0 4.5h20M5 0v4.5M15 5v4.5" stroke="#dba487" strokeWidth=".9" opacity=".55" />
        </pattern>
        <pattern id="bs-wood" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#7b5a3c" />
          <path d="M0 0v12M6 0v12" stroke="#5e4329" strokeWidth="1.2" />
        </pattern>
        <pattern id="bs-ins" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#f3d58b" />
          <circle cx="2.5" cy="2.5" r="1.1" fill="#e0b257" />
        </pattern>
      </defs>
      <rect width="400" height="290" rx="18" fill="#f2f7f3" />
      <ellipse cx="200" cy="256" rx="178" ry="14" fill="#c7dace" />
      {basement && <rect x={x0} y={baseY} width={x1 - x0} height="14" fill="#8f8a80" />}
      {flat ? (
        <rect x={x0 - 8} y={topY - roofH} width={x1 - x0 + 16} height={roofH} rx="2" fill={roofTint} />
      ) : (
        <path d={`M${x0 - 14} ${topY} L200 ${topY - roofH} L${x1 + 14} ${topY} Z`} fill={roofTint} />
      )}
      {focusAttic && !flat && <path d={`M${x0 + 10} ${topY - 2} H${x1 - 10} L${x1 - 26} ${topY - 12} H${x0 + 26} Z`} fill="url(#bs-ins)" />}
      {focusAttic && flat && <rect x={x0} y={topY - 4} width={x1 - x0} height="6" fill="url(#bs-ins)" />}
      {atticUtilized && !flat && <rect x="182" y={topY - roofH * 0.55} width="36" height="26" rx="2" fill="#fbe6bf" stroke="#fff" strokeWidth="3" />}
      <rect x={x0} y={topY} width={x1 - x0} height={bodyH} fill={wallFill} />
      {focusWall && (
        <>
          <rect x={x0} y={topY} width="9" height={bodyH} fill="url(#bs-ins)" />
          <rect x={x1 - 9} y={topY} width="9" height={bodyH} fill="url(#bs-ins)" />
        </>
      )}
      {Array.from({ length: f }).map((_, i) => {
        const y = topY + i * floorH + 16;
        return (
          <g key={i}>
            {[100, 160, 240, 290].map((x) =>
              i === f - 1 && x === 160 ? null : <rect key={x} x={x - 14} y={y} width="28" height="32" rx="2" fill="#fbe6bf" stroke="#fff" strokeWidth="3" />,
            )}
          </g>
        );
      })}
      <rect x="146" y={baseY - 48} width="28" height="48" rx="2" style={{ fill: "var(--color-forest-800)" }} />
    </svg>
  );
}
