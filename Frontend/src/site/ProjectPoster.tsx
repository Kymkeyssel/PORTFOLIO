import type { ShowcaseProject } from '@/data/projects';

/** Typographic stand-in for projects that have no screenshots yet. */
export default function ProjectPoster({ project }: { project: ShowcaseProject }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-ink-900"
      style={{ containerType: 'inline-size', background: `radial-gradient(120% 90% at 100% 0%, ${project.accent}40, transparent 55%), #0d0b22` }}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `repeating-linear-gradient(-28deg, ${project.accent} 0 1px, transparent 1px 22px)`,
        }}
      />
      <p
        className="display absolute bottom-[0.02em] left-[0.06em] whitespace-nowrap leading-none"
        style={{ color: project.accent, fontSize: `${Math.min(26, 170 / project.name.length)}cqw` }}
      >
        {project.name}
      </p>
      <ul className="absolute right-5 top-5 flex max-w-[60%] flex-wrap justify-end gap-1.5">
        {project.stack.slice(0, 5).map((s) => (
          <li key={s} className="rounded-full bg-ink/60 px-2.5 py-1 text-xs text-bone/80 ring-1 ring-bone/15">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
