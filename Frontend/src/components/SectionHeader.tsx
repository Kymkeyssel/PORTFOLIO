import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  label: string;
  title: string;
  subtitle: string;
  accent: string;
  chip: string;
}

export default function SectionHeader({
  icon: Icon,
  label,
  title,
  subtitle,
  accent,
  chip,
}: Props) {
  return (
    <div className="mb-10 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
      <span
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
        style={{ background: `${chip}1a`, color: chip, border: `1px solid ${chip}33` }}
      >
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <span className={`text-gradient bg-gradient-to-r ${accent}`}>
          {title}
        </span>
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}
