interface Props {
  title: string;
  desc: string;
  chip: string;
  index: number;
}

export default function ServiceCard({ title, desc, chip, index }: Props) {
  return (
    <div
      className="glass-card group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
      style={{ animation: `fadeUp 0.6s ${index * 0.07}s both` }}
    >
      <span
        className="absolute left-0 top-0 h-full w-1 transition-all duration-300 group-hover:w-1.5"
        style={{ background: chip }}
      />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-white/60">{desc}</p>
    </div>
  );
}
