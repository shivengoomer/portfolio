"use client";

import { useId } from "react";

export function FooterArtwork() {
  const id = useId().replace(/:/g, "");
  return (
    <div className="footer-artwork" aria-hidden="true">
      <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="var(--footer-paper)" opacity="0.28" /></pattern>
          {Array.from({ length: 8 }, (_, i) => {
            const r = 180 + i * 76;
            return <path key={i} id={`${id}-arc-${i}`} d={`M ${800 - r} -130 A ${r} ${r} 0 0 0 ${800 + r} -130`} />;
          })}
        </defs>
        <path fill="var(--footer-ink)" d="M0 0h1600v420H0z" />
        <path fill={`url(#${id}-dots)`} d="M0 0h1600v420H0z" />
        <circle cx="800" cy="-130" r="175" fill="#f25c2a" />
        <g fill="var(--footer-paper)" fontFamily="monospace" fontSize="27" letterSpacing="5">
          {Array.from({ length: 8 }, (_, i) => <text key={i} fill={i === 1 ? "#f25c2a" : "var(--footer-paper)"}><textPath href={`#${id}-arc-${i}`} startOffset={i % 2 ? "-9%" : "2%"}>{"SHIVEN GOOMER · CODE WITH INTENT · BUILD SOMETHING THAT MATTERS · ".repeat(5)}</textPath></text>)}
        </g>
        {/* A deterministic pixel edge keeps server and client markup identical. */}
        {Array.from({ length: 80 }, (_, col) => {
          const top = 235 + ((col * 37 + col * col * 13) % 110);
          return <rect key={`edge-${col}`} x={col * 20} y={top} width="20.5" height={420 - top} fill="var(--footer-paper)" />;
        })}
        {Array.from({ length: 150 }, (_, i) => {
          const x = (i * 137 + 31) % 1600;
          const y = 218 + ((i * 47) % 190);
          return <g key={`pixel-${i}`}><rect x={x} y={y} width="12" height="17" fill={i % 3 === 0 ? "var(--footer-ink)" : "var(--footer-paper)"} /><text x={x + 2} y={y + 13} fontFamily="monospace" fontSize="13" fill={i % 3 === 0 ? "var(--footer-paper)" : "var(--footer-ink)"} opacity={y > 345 ? 0.35 : 0.8}>{"BUILD<>/01{}"[i % 11]}</text></g>;
        })}
      </svg>
    </div>
  );
}

