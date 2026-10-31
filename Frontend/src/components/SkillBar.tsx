import type { Skill } from '@/data/portfolio';

interface Props {
  skill: Skill;
  chip: string;
  index: number;
}

export default function SkillBar({ skill, chip, index }: Props) {
  return (
    <div
      className="glass-card p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
      style={{ animation: `fadeUp 0.6s ${index * 0.07}s both` }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-white">{skill.name}</h4>
          {skill.blurb && (
            <p className="text-xs text-white/50">{skill.blurb}</p>
          )}
        </div>
        <span
          className="font-mono text-xs font-semibold"
          style={{ color: chip }}
        >
          {skill.level}%
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${skill.level}%`,
            background: `linear-gradient(90deg, ${chip}, ${chip}aa)`,
            boxShadow: `0 0 12px ${chip}66`,
            animation: `fadeIn 1s ${index * 0.07}s both`,
          }}
        />
      </div>
    </div>
  );
}
