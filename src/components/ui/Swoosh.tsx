import { useId } from "react";

const PIXELS = [
  [613, -12, 10],
  [620, -34, 14],
  [637, -60, 20],
  [660, -88, 24],
] as const;

/** Decoration based on the arc and rising pixels in the company logo. */
export function Swoosh({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="-6 -94 700 424" className={className} aria-hidden fill="none">
      <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width="720" height="360">
        <path
          className="swoosh-draw"
          pathLength={1}
          d="M-6 270C115 306 240 315 330 315C530 315 655 222 655 112C655 70 642 32 620-6"
          stroke="#fff"
          strokeWidth="30"
        />
      </mask>
      <path
        mask={`url(#${id})`}
        fill="var(--color-cyan)"
        d="M0 272C120 310 250 320 330 320C540 320 661 230 661 115C661 70 646 30 622 0C640 35 650 70 650 110C650 215 520 306 330 309C230 310 110 300 0 272Z"
      />
      {PIXELS.map(([x, y, s]) => (
        <rect key={x} className="swoosh-pixel" x={x} y={y} width={s} height={s} fill="var(--color-cyan)" />
      ))}
    </svg>
  );
}
