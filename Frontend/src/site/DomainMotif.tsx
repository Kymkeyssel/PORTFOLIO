import { motion, useReducedMotion } from 'framer-motion';

/**
 * Faint line-art motif per domain, drawn in the domain colour.
 * Meant to sit behind the content at very low opacity.
 */
export default function DomainMotif({ id, color, active = false }: { id: string; color: string; active?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -right-10 top-10 h-[115%] w-auto max-w-none transition-opacity duration-700"
      style={{ color, opacity: active ? 0.12 : 0.06 }}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      animate={reduce ? undefined : { y: [0, -10, 4, 0], rotate: [0, 1.5, -1, 0] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden
    >
      {MOTIFS[id] ?? MOTIFS.dev}
    </motion.svg>
  );
}

const codeLines = [
  [40, 150], [70, 210], [70, 120], [100, 180], [100, 90], [70, 160], [40, 60], [40, 190], [70, 140], [100, 200], [70, 100], [40, 80],
];

const MOTIFS: Record<string, JSX.Element> = {
  // Code editor: brackets, indented lines, a cursor
  dev: (
    <g>
      <path d="M120 40 L70 90 L120 140" strokeWidth={3} />
      <path d="M280 40 L330 90 L280 140" strokeWidth={3} />
      <path d="M220 30 L180 150" strokeWidth={3} />
      {codeLines.map(([x, w], i) => (
        <rect key={i} x={x} y={190 + i * 16} width={w} height={6} rx={3} />
      ))}
      <path d="M300 266 V284" strokeWidth={3} />
    </g>
  ),
  // Pen tool: bezier curve with anchors and handles, colour circles
  design: (
    <g>
      <path d="M40 300 C 120 120, 240 380, 360 160" strokeWidth={2.4} />
      <rect x="34" y="294" width="12" height="12" />
      <rect x="354" y="154" width="12" height="12" />
      <path d="M40 300 L120 120 M360 160 L240 380" strokeDasharray="4 6" />
      <circle cx="120" cy="120" r="6" />
      <circle cx="240" cy="380" r="6" />
      <circle cx="270" cy="90" r="56" />
      <circle cx="310" cy="90" r="56" />
      <circle cx="290" cy="56" r="56" />
      <path d="M60 60 L110 110 L80 120 Z" />
    </g>
  ),
  // Wireframe: browser window, layout blocks, cursor
  uiux: (
    <g>
      <rect x="30" y="40" width="340" height="300" rx="10" />
      <path d="M30 76 H370" />
      <circle cx="52" cy="58" r="5" /><circle cx="70" cy="58" r="5" /><circle cx="88" cy="58" r="5" />
      <rect x="54" y="100" width="180" height="20" rx="4" />
      <rect x="54" y="132" width="120" height="10" rx="5" />
      <rect x="54" y="170" width="140" height="140" rx="6" />
      <path d="M54 170 L194 310 M194 170 L54 310" strokeDasharray="3 6" />
      <rect x="214" y="170" width="132" height="60" rx="6" />
      <rect x="214" y="250" width="132" height="60" rx="6" />
      <path d="M300 280 L300 340 L316 324 L328 352 L340 346 L328 320 L350 320 Z" strokeWidth={2} />
    </g>
  ),
  // Infinity loop + server racks + pipeline nodes
  devops: (
    <g>
      <path d="M80 120 C 80 60, 180 60, 200 120 C 220 180, 320 180, 320 120 C 320 60, 220 60, 200 120 C 180 180, 80 180, 80 120 Z" strokeWidth={2.4} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="70" y={230 + i * 44} width="150" height="34" rx="6" />
          <circle cx="92" cy={247 + i * 44} r="4" />
          <path d={`M110 ${247 + i * 44} H190`} />
        </g>
      ))}
      <path d="M240 260 H300 V340 H360" strokeDasharray="5 6" />
      <circle cx="300" cy="260" r="8" /><circle cx="300" cy="340" r="8" /><circle cx="360" cy="340" r="8" />
    </g>
  ),
  // Neural network: layers of nodes fully connected
  ai: (
    <g>
      {(() => {
        const layers = [[90, 170, 250, 330], [60, 140, 220, 300, 380], [130, 210, 290], [210]];
        const xs = [60, 160, 260, 350];
        const out: JSX.Element[] = [];
        layers.forEach((ys, li) => {
          if (li < layers.length - 1) {
            ys.forEach((y) =>
              layers[li + 1].forEach((y2) =>
                out.push(<path key={`${li}-${y}-${y2}`} d={`M${xs[li]} ${y} L${xs[li + 1]} ${y2}`} strokeWidth={0.8} />)
              )
            );
          }
          ys.forEach((y) => out.push(<circle key={`n${li}-${y}`} cx={xs[li]} cy={y} r={10} fill="#070615" strokeWidth={1.8} />));
        });
        return out;
      })()}
    </g>
  ),
};
