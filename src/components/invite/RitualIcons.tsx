// Gujarati-inspired line icons for each ritual (stroke uses currentColor)
const base = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function SproutIcon(p: { className?: string }) {
  // Jvaara pot with barley sprouts
  return (
    <svg {...base} {...p}>
      <path d="M9 19h14l-2 8H11z" />
      <path d="M8 19h16" />
      <path d="M16 19V9M16 13c-3-1-5-3-5-6 3 0 5 2 5 6zM16 11c3-1 5-3 5-6-3 0-5 2-5 6z" />
      <path d="M12 19c0-3-1-5-3-6M20 19c0-3 1-5 3-6" />
    </svg>
  );
}

export function OmIcon(p: { className?: string }) {
  return (
    <svg {...base} {...p}>
      <circle cx="16" cy="16" r="12" />
      <text x="16" y="21.5" textAnchor="middle" fontSize="15" fill="currentColor" stroke="none" fontFamily="serif">
        ॐ
      </text>
    </svg>
  );
}

export function ScrollIcon(p: { className?: string }) {
  return (
    <svg {...base} {...p}>
      <path d="M8 7h14a3 3 0 0 1 3 3v15H11a3 3 0 0 1-3-3z" />
      <path d="M8 7a3 3 0 0 0-3 3v2h3" />
      <path d="M12 13h9M12 17h9M12 21h6" />
      <path d="M25 25a3 3 0 0 1-3 3H11" />
    </svg>
  );
}

export function KalashIcon(p: { className?: string }) {
  return (
    <svg {...base} {...p}>
      <path d="M10 13c-3 2-4 5-3 8 1 4 5 6 9 6s8-2 9-6c1-3 0-6-3-8z" />
      <path d="M11 13h10M12 13v-2h8v2" />
      <path d="M16 11c-2-2-5-3-7-2M16 11c2-2 5-3 7-2M16 11V5" />
      <circle cx="16" cy="4" r="1.4" />
      <path d="M10 20h12" />
    </svg>
  );
}

export function HandsIcon(p: { className?: string }) {
  // Joined hands with sacred thread
  return (
    <svg {...base} {...p}>
      <path d="M6 22l5-5c1-1 3-1 4 0l1 1 1-1c1-1 3-1 4 0l5 5" />
      <path d="M6 22c2 3 6 4 10 4s8-1 10-4" />
      <path d="M11 17l-3-6M21 17l3-6" />
      <circle cx="16" cy="9" r="3" />
      <path d="M16 6V3" />
    </svg>
  );
}

export function DoliIcon(p: { className?: string }) {
  // Palanquin for vidaay
  return (
    <svg {...base} {...p}>
      <path d="M3 12h26" />
      <path d="M9 12c0-4 3-7 7-7s7 3 7 7" />
      <path d="M10 12v11h12V12" />
      <path d="M13 23v-6a3 3 0 0 1 6 0v6" />
      <path d="M8 26h16" />
    </svg>
  );
}

export function ThaliIcon(p: { className?: string }) {
  return (
    <svg {...base} {...p}>
      <ellipse cx="16" cy="20" rx="12" ry="5" />
      <ellipse cx="16" cy="19" rx="8" ry="3" />
      <circle cx="11" cy="18" r="1.2" />
      <circle cx="21" cy="18" r="1.2" />
      <path d="M16 15c-1-2 0-4 1-5 1 1 2 3 1 5" />
      <path d="M16 15v2" />
    </svg>
  );
}

export const RITUAL_ICONS = [SproutIcon, OmIcon, ScrollIcon, KalashIcon, HandsIcon, DoliIcon, ThaliIcon];
