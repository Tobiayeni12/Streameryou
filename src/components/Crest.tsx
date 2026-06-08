'use client';

interface CrestProps {
  size?: number;
  className?: string;
}

export default function Crest({ size = 80, className = '' }: CrestProps) {
  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 100 110"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shield background */}
      <path
        d="M50 5 L90 20 L90 65 Q90 95 50 105 Q10 95 10 65 L10 20 Z"
        fill="#5C0013"
        stroke="#F4B400"
        strokeWidth="3"
      />
      {/* Shield inner border */}
      <path
        d="M50 12 L84 25 L84 64 Q84 89 50 98 Q16 89 16 64 L16 25 Z"
        fill="none"
        stroke="#D89A00"
        strokeWidth="1.5"
        strokeDasharray="4,2"
      />
      {/* Quadrant divider vertical */}
      <line x1="50" y1="18" x2="50" y2="88" stroke="#F4B400" strokeWidth="1.5" />
      {/* Quadrant divider horizontal */}
      <line x1="18" y1="53" x2="82" y2="53" stroke="#F4B400" strokeWidth="1.5" />
      {/* Top left - S */}
      <text x="32" y="44" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#F4B400" fontFamily="Cinzel, serif">S</text>
      {/* Top right - U */}
      <text x="68" y="44" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#F4B400" fontFamily="Cinzel, serif">U</text>
      {/* Bottom left - star */}
      <text x="32" y="78" textAnchor="middle" fontSize="14" fill="#D89A00">★</text>
      {/* Bottom right - year */}
      <text x="68" y="76" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#D89A00" fontFamily="IBM Plex Mono, monospace">2026</text>
      {/* Crown */}
      <path
        d="M36 8 L41 2 L46 8 L50 1 L54 8 L59 2 L64 8 L60 11 L50 8 L40 11 Z"
        fill="#F4B400"
        stroke="#D89A00"
        strokeWidth="0.5"
      />
      {/* Laurel left */}
      <ellipse cx="22" cy="50" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(-30 22 50)" />
      <ellipse cx="18" cy="44" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(-20 18 44)" />
      <ellipse cx="17" cy="56" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(-40 17 56)" />
      {/* Laurel right */}
      <ellipse cx="78" cy="50" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(30 78 50)" />
      <ellipse cx="82" cy="44" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(20 82 44)" />
      <ellipse cx="83" cy="56" rx="5" ry="2.5" fill="none" stroke="#D89A00" strokeWidth="1" transform="rotate(40 83 56)" />
      {/* Bottom banner */}
      <rect x="25" y="100" width="50" height="8" rx="1" fill="#F4B400" />
      <text x="50" y="107" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#3D000D" fontFamily="Cinzel, serif">STREAMER UNIVERSITY</text>
    </svg>
  );
}
