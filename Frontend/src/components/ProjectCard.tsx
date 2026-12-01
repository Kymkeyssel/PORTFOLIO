import type { ProjectCase } from '@/data/portfolio';
import { Target, Wrench, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  project: ProjectCase;
  chip: string;
  index: number;
}

export default function ProjectCard({ project, chip, index }: Props) {
  const { lang, t } = useLanguage();
  return (
    <article
      className="glass-card group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/10"
      style={{ animation: `fadeUp 0.6s ${index * 0.08}s both` }}
    >
      <div
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
        style={{ background: chip }}
      />
      <div className="flex items-center gap-3">
        <span
          className="grid h-11 w-11 place-items-center rounded-2xl text-xl"
          style={{ background: `${chip}22`, border: `1px solid ${chip}44` }}
        >
          {project.emoji}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-white">{project.title}</h3>
          {(project.kind || project.status) && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {project.kind && <span className="text-[11px] font-medium text-white/50">{project.kind}</span>}
              {project.status === 'in_progress' && (
                <span className="rounded-full border border-dashed border-amber-300/40 bg-amber-300/10 px-2 text-[10px] font-semibold text-amber-200">
                  {lang === 'fr' ? 'En cours' : 'In progress'}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex gap-2">
          <Target className="mt-0.5 h-4 w-4 shrink-0" style={{ color: chip }} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{t('project_card_context')}</p>
            <p className="text-white/70">{project.context}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Wrench className="mt-0.5 h-4 w-4 shrink-0" style={{ color: chip }} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{t('project_card_approach')}</p>
            <p className="text-white/70">{project.approach}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" style={{ color: chip }} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{t('project_card_results')}</p>
            <p className="font-medium text-white" style={{ color: chip }}>{project.results}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full px-2.5 py-1 text-[11px] font-medium"
            style={{ background: `${chip}1a`, color: chip, border: `1px solid ${chip}33` }}>
            {t}
          </span>
        ))}
      </div>

      {(project.links?.demo || project.links?.repository) && (
        <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-4">
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noreferrer"
              className="text-xs font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
              {lang === 'fr' ? 'Démo en ligne' : 'Live demo'}
            </a>
          )}
          {project.links.repository && (
            <a href={project.links.repository} target="_blank" rel="noreferrer"
              className="text-xs font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
              {lang === 'fr' ? 'Code source' : 'Source code'}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
