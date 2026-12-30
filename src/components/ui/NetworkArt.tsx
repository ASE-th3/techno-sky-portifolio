import { Laptop, Monitor, Printer, Router, Server, Smartphone, type LucideIcon } from "lucide-react";

/** Faint node mesh behind the hero text. */
const NODES = [
  [40, 120], [190, 50], [330, 150], [150, 260], [480, 60], [610, 190], [430, 300], [720, 70],
  [270, 400], [560, 420], [770, 330], [60, 430], [690, 500], [380, 530], [170, 560],
] as const;
const EDGES = [
  [0, 1], [1, 2], [0, 3], [2, 3], [2, 4], [4, 5], [2, 6], [5, 6], [4, 7], [5, 7], [3, 8], [6, 8],
  [6, 9], [5, 10], [9, 10], [3, 11], [8, 11], [9, 12], [10, 12], [8, 13], [9, 13], [8, 14], [11, 14],
] as const;

export function NetworkMesh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden fill="none">
      {EDGES.map(([a, b], i) => {
        const line = { x1: NODES[a][0], y1: NODES[a][1], x2: NODES[b][0], y2: NODES[b][1] };
        return (
          <g key={i}>
            <line {...line} stroke="var(--color-muted)" strokeOpacity=".18" />
            {i % 4 === 0 && (
              <line {...line} className="link-pulse" style={{ animationDelay: `${-i * 0.7}s` }} stroke="var(--color-cyan)" strokeWidth="2" />
            )}
          </g>
        );
      })}
      {NODES.map(([x, y], i) => (
        <rect key={i} x={x - 3} y={y - 3} width="6" height="6" fill="var(--color-cyan)" fillOpacity={i % 3 ? 0.35 : 0.8} />
      ))}
    </svg>
  );
}

/** Office network drawing for the networking service card. */
const DEVICES: Array<{ x: number; y: number; icon: LucideIcon; root?: boolean }> = [
  { x: 240, y: 60, icon: Router, root: true },
  { x: 240, y: 170, icon: Server, root: true },
  { x: 60, y: 280, icon: Monitor },
  { x: 180, y: 280, icon: Laptop },
  { x: 300, y: 280, icon: Printer },
  { x: 420, y: 280, icon: Smartphone },
];
const LINKS = [
  "M240 60V170",
  "M240 170V225H60V280",
  "M240 170V225H180V280",
  "M240 170V225H300V280",
  "M240 170V225H420V280",
];

export function NetworkTopology({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 340" className={className} aria-hidden fill="none">
      {LINKS.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="var(--color-muted)" strokeOpacity=".35" strokeWidth="1.5" />
          <path d={d} className="link-pulse" style={{ animationDelay: `${-i * 1.1}s` }} stroke="var(--color-cyan)" strokeWidth="3" />
        </g>
      ))}
      {DEVICES.map(({ x, y, icon: Icon, root }) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x - 30} y={y - 30} width="60" height="60" rx="12"
            fill={root ? "var(--color-cyan)" : "var(--color-navy)"}
            stroke="var(--color-cyan)" strokeOpacity={root ? 1 : 0.4}
          />
          <Icon x={x - 14} y={y - 14} width={28} height={28} color={root ? "var(--color-navy)" : "var(--color-cyan)"} strokeWidth={1.75} />
        </g>
      ))}
    </svg>
  );
}
