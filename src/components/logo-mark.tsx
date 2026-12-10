import { useId } from "react";

// FY monogram: ink tile with the hero's sky → violet → pink → amber gradient. Kept in sync with src/app/icon.svg.
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const fill = `fy-fill-${id}`;
  const edge = `fy-edge-${id}`;

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={fill} x1="12" y1="16" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--tone-sky)" />
          <stop offset="0.38" stopColor="var(--tone-violet)" />
          <stop offset="0.7" stopColor="var(--tone-pink)" />
          <stop offset="1" stopColor="var(--tone-amber)" />
        </linearGradient>
        <linearGradient id={edge} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--tone-sky)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--tone-amber)" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#121417" stroke={`url(#${edge})`} strokeWidth="2" />
      <path
        d="M17 46V18h13M17 31h10M34 18l8.5 13L51 18M42.5 31v15"
        fill="none"
        stroke={`url(#${fill})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
