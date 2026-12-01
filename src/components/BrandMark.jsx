import { useId } from "react";

export default function BrandMark({ className = "", progress = 0, title }) {
  const gid = useId().replace(/:/g, "");
  const turn = Math.max(0, Math.min(Number(progress) || 0, 1)) * 14;

  return (
    <svg
      className={`brand-mark ${className}`.trim()}
      viewBox="0 0 64 92"
      style={{ "--turn": `${turn}deg` }}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title || undefined}
    >
      <defs>
        <linearGradient id={`${gid}-gem`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#4c8dff" />
          <stop offset="0.5" stopColor="#8a5cff" />
          <stop offset="1" stopColor="#ff5b73" />
        </linearGradient>
      </defs>
      <path className="ring ring-a" pathLength="100" d="M32 3C47 16 58 30 58 46C58 66 46 78 32 90C18 78 6 66 6 46C6 30 17 16 32 3Z" />
      <path className="ring ring-b" pathLength="100" d="M32 14C43 24 50 34 50 46C50 60 42 70 32 78C22 70 14 60 14 46C14 34 21 24 32 14Z" />
      <path className="ring ring-c" pathLength="100" d="M32 26C39 33 43 39 43 47C43 56 38 63 32 68C26 63 21 56 21 47C21 39 25 33 32 26Z" />
      <path className="gem" d="M32 63L38 71L32 79L26 71Z" fill={`url(#${gid}-gem)`} />
    </svg>
  );
}

export function Plate({ accent = "cold" }) {
  return (
    <div className={`plate accent-${accent}`} aria-hidden="true">
      <BrandMark className="plate-mark" />
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
