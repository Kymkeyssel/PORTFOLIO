import type { Skill } from '@/data/portfolio';
import { useState } from 'react';

interface Props {
  skills: Skill[];
  chip: string;
  domain: string;
}

export default function SkillChart({ skills, chip, domain }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(true);

  const dismissHint = () => setShowHint(false);

  const chart = (() => {
    switch (domain) {
      case 'dev':
        return <DonutChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      case 'design':
        return <BarChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      case 'uiux':
        return <RadarChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      case 'maintenance':
        return <GaugeChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      case 'cloud':
        return <VerticalBarChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      case 'ai':
        return <NetworkChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
      default:
        return <DonutChart skills={skills} chip={chip} hovered={hovered} onHover={setHovered} />;
    }
  })();

  return (
    <div className="relative w-full" style={{ minHeight: 320 }}>
      {chart}
      {hovered && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 glass-strong rounded-xl px-4 py-2 text-xs text-white/90 whitespace-nowrap pointer-events-none">
          {hovered}
        </div>
      )}
      {showHint && (
        <div className="absolute top-2 left-2 z-10">
          <div className="glass-strong rounded-2xl px-4 py-2.5 text-[10px] text-white/90 shadow-xl max-w-[180px] leading-tight">
            Passer le curseur sur un point
            <br />
            pour visualiser
            <button
              onClick={dismissHint}
              className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition text-[9px] font-bold"
              aria-label="Fermer"
            >
              ok
            </button>
          </div>
          <div className="flex justify-center">
            <svg width="20" height="10" viewBox="0 0 20 10" className="block">
              <path d="M10 0 C10 0 0 5 0 5 C0 5 10 10 10 10 C10 10 20 5 20 5 C20 5 10 0 10 0 Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

function DonutChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 110;
  const innerR = 70;
  const total = skills.reduce((s, sk) => s + sk.level, 0);
  let cumulative = 0;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[320px] mx-auto">
      {skills.map((skill) => {
        const pct = skill.level / total;
        const startAngle = cumulative * 360;
        const endAngle = (cumulative + pct) * 360;
        cumulative += pct;
        const isHovered = hovered === skill.name;
        const r = isHovered ? outerR + 6 : outerR;
        const ir = isHovered ? innerR + 4 : innerR;
        const gap = 0.02;
        const sa = (startAngle + gap * 180 / Math.PI) * Math.PI / 180;
        const ea = (endAngle - gap * 180 / Math.PI) * Math.PI / 180;
        const x1o = cx + r * Math.cos(sa - Math.PI / 2);
        const y1o = cy + r * Math.sin(sa - Math.PI / 2);
        const x2o = cx + r * Math.cos(ea - Math.PI / 2);
        const y2o = cy + r * Math.sin(ea - Math.PI / 2);
        const x1i = cx + ir * Math.cos(ea - Math.PI / 2);
        const y1i = cy + ir * Math.sin(ea - Math.PI / 2);
        const x2i = cx + ir * Math.cos(sa - Math.PI / 2);
        const y2i = cy + ir * Math.sin(sa - Math.PI / 2);
        const largeArc = pct > 0.5 ? 1 : 0;
        const d = `M ${x1o} ${y1o} A ${r} ${r} 0 ${largeArc} 1 ${x2o} ${y2o} L ${x1i} ${y1i} A ${ir} ${ir} 0 ${largeArc} 0 ${x2i} ${y2i} Z`;
        return (
          <path
            key={skill.name}
            d={d}
            fill={chip}
            opacity={isHovered ? 1 : 0.75}
            stroke={isHovered ? '#fff' : 'transparent'}
            strokeWidth={isHovered ? 2 : 0}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => onHover(`${skill.name} — ${skill.level}%`)}
            onMouseLeave={() => onHover(null)}
            style={{ filter: isHovered ? `drop-shadow(0 0 8px ${chip}88)` : 'none' }}
          />
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Sora, sans-serif">
        {Math.round(total / skills.length)}%
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="white/50" fontSize="10" fontFamily="Sora, sans-serif">
        MOYENNE
      </text>
    </svg>
  );
}

function BarChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  const maxLen = Math.max(...skills.map(s => s.name.length));
  return (
    <div className="flex flex-col gap-3 px-4">
      {skills.map((skill) => {
        const isHovered = hovered === skill.name;
        return (
          <div
            key={skill.name}
            className="flex items-center gap-3 cursor-pointer group"
            onMouseEnter={() => onHover(`${skill.name} — ${skill.level}%`)}
            onMouseLeave={() => onHover(null)}
          >
            <span className={`w-28 text-right text-xs transition-all duration-300 ${isHovered ? 'text-white font-semibold' : 'text-white/50'}`} style={{ minWidth: maxLen > 12 ? 120 : 100 }}>
              {skill.name}
            </span>
            <div className="flex-1 h-6 rounded-full bg-white/5 overflow-hidden relative">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${skill.level}%`,
                  background: `linear-gradient(90deg, ${chip}44, ${chip})`,
                  boxShadow: isHovered ? `0 0 16px ${chip}66` : `0 0 8px ${chip}33`,
                }}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono font-semibold text-white/80">
                {skill.level}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RadarChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  const n = skills.length;
  const cx = 160;
  const cy = 160;
  const r = 110;
  const angleStep = (2 * Math.PI) / n;

  const points = skills.map((s, i) => {
    const angle = i * angleStep - Math.PI / 2;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      level: s.level,
      name: s.name,
      angle,
    };
  });

  const dataPath = points.map(p => `${cx + (p.level / 100) * r * Math.cos(p.angle)},${cy + (p.level / 100) * r * Math.sin(p.angle)}`).join(' ');
  const gridLevels = [25, 50, 75, 100];

  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-[320px] mx-auto">
      {gridLevels.map(l => {
        const pts = points.map(p => `${cx + (l / 100) * r * Math.cos(p.angle)},${cy + (l / 100) * r * Math.sin(p.angle)}`).join(' ');
        return (
          <polygon key={l} points={pts} fill="none" stroke="#e3e3e3" strokeOpacity={0.3} strokeWidth="2" />
        );
      })}
      {points.map((p, i) => {
        const ex = cx + r * Math.cos(p.angle);
        const ey = cy + r * Math.sin(p.angle);
        return (
          <line key={i} x1={cx} y1={cy} x2={ex} y2={ey} stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
        );
      })}
      <polygon
        points={dataPath}
        fill={`${chip}33`}
        stroke={chip}
        strokeOpacity={1}
        strokeWidth="2"
        className="transition-all duration-500"
      />
      {points.map((p, i) => {
        const isHovered = hovered === p.name;
        const dx = cx + (isHovered ? 1.25 : 1) * r * Math.cos(p.angle);
        const dy = cy + (isHovered ? 1.25 : 1) * r * Math.sin(p.angle);
        return (
          <g key={i} className="cursor-pointer" onMouseEnter={() => onHover(`${p.name} — ${p.level}%`)} onMouseLeave={() => onHover(null)}>
            <circle cx={dx} cy={dy} r={isHovered ? 6 : 4} fill={chip} stroke={isHovered ? '#fff' : chip} strokeWidth={isHovered ? 2 : 1} />
            <text
              x={cx + (r + 18) * Math.cos(p.angle)}
              y={cy + (r + 18) * Math.sin(p.angle)}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isHovered ? 'white' : 'rgba(255,255,255,0.5)'}
              fontSize="9"
              fontFamily="Sora, sans-serif"
              fontWeight={isHovered ? '600' : '400'}
            >
              {p.name.length > 10 ? p.name.substring(0, 9) + '…' : p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function GaugeChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  return (
    <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-4 sm:px-4">
      {skills.map((skill) => {
        const isHovered = hovered === skill.name;
        const circumference = 2 * Math.PI * 36;
        const offset = circumference - (skill.level / 100) * circumference;
        return (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onMouseEnter={() => onHover(`${skill.name} — ${skill.level}%`)}
            onMouseLeave={() => onHover(null)}
          >
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
              <circle
                cx="40" cy="40" r="36" fill="none" stroke={chip} strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
                className="transition-all duration-1000 ease-out"
                style={{ filter: isHovered ? `drop-shadow(0 0 6px ${chip}88)` : 'none' }}
              />
              <text x="40" y="44" textAnchor="middle" fill="white" fontSize="12" fontWeight="700" fontFamily="Sora, sans-serif">
                {skill.level}%
              </text>
            </svg>
            <span className={`text-[10px] text-center leading-tight transition-colors duration-300 ${isHovered ? 'text-white font-semibold' : 'text-white/40'}`} style={{ maxWidth: 70 }}>
              {skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function VerticalBarChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  const maxH = 180;
  return (
    <div className="flex items-end justify-center gap-1 px-1 pb-8 sm:gap-3 sm:px-4" style={{ height: 260 }}>
      {skills.map((skill) => {
        const isHovered = hovered === skill.name;
        const h = (skill.level / 100) * maxH;
        return (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-2 cursor-pointer group"
            onMouseEnter={() => onHover(`${skill.name} — ${skill.level}%`)}
            onMouseLeave={() => onHover(null)}
          >
            <div className="relative w-7 sm:w-10" style={{ height: maxH }}>
              <div
                className="absolute bottom-0 w-full rounded-t-lg transition-all duration-700 ease-out"
                style={{
                  height: `${h}px`,
                  background: `linear-gradient(0deg, ${chip}44, ${chip})`,
                  boxShadow: isHovered ? `0 0 20px ${chip}66` : `0 4px 12px ${chip}22`,
                }}
              />
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {skill.level}%
              </span>
            </div>
            <span className={`max-w-8 break-words text-center text-[8px] leading-tight transition-colors duration-300 sm:max-w-[50px] sm:text-[9px] ${isHovered ? 'text-white font-semibold' : 'text-white/40'}`}>
              {skill.name.length > 8 ? skill.name.substring(0, 7) + '…' : skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function NetworkChart({ skills, chip, hovered, onHover }: { skills: Skill[]; chip: string; hovered: string | null; onHover: (v: string | null) => void }) {
  const cx = 160;
  const cy = 160;
  const r = 100;
  const n = skills.length;

  const nodes = skills.map((s, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    return {
      ...s,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      angle,
    };
  });

  const centerR = 30 + (hovered ? 4 : 0);

  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-[320px] mx-auto">
      {nodes.map((n1, i) =>
        nodes.slice(i + 1).map((n2, j) => (
          <line
            key={`${i}-${j}`}
            x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
            className="transition-all duration-300"
          />
        ))
      )}
      {nodes.map((node, i) => {
        const isHovered = hovered === node.name;
        const nodeR = isHovered ? 22 : 16 + (node.level / 100) * 8;
        return (
          <g key={i} className="cursor-pointer" onMouseEnter={() => onHover(`${node.name} — ${node.level}%`)} onMouseLeave={() => onHover(null)}>
            <circle cx={node.x} cy={node.y} r={nodeR} fill={`${chip}${isHovered ? '55' : '33'}`} stroke={chip} strokeWidth={isHovered ? 2 : 1} />
            <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="8" fontWeight="600" fontFamily="Sora, sans-serif">
              {node.level}%
            </text>
            <text x={node.x} y={node.y + nodeR + 12} textAnchor="middle" fill={isHovered ? 'white' : 'rgba(255,255,255,0.4)'} fontSize="8" fontFamily="Sora, sans-serif">
              {node.name.length > 12 ? node.name.substring(0, 11) + '…' : node.name}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={centerR} fill={`${chip}22`} stroke={chip} strokeWidth="1.5" />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="Sora, sans-serif">
        SKILLS
      </text>
    </svg>
  );
}
