import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { SHOWCASE, type ShowcaseProject } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';
import ProjectCollage from './ProjectCollage';
import { useT } from './useT';

// Irregular placement on a 12-column grid: widths and vertical offsets vary on purpose.
const PLACEMENT = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-48',
  'lg:col-span-5 lg:col-start-2 lg:-mt-10',
  'lg:col-span-6 lg:col-start-7 lg:mt-24',
  'lg:col-span-6 lg:-mt-8',
  'lg:col-span-5 lg:col-start-8 lg:mt-40',
  'lg:col-span-6 lg:col-start-4 lg:-mt-4',
];

export function ProjectTile({ project, index }: { project: ShowcaseProject; index: number }) {
  const { lang } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();
  const c = project[lang];
  const name = lang === 'en' && project.slug === 'identites-visuelles' ? 'Visual identities' : project.name;

  return (
    <motion.article
      className="group relative"
      aria-labelledby={`p-${project.slug}`}
      initial={reduce ? false : { opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/projets/${project.slug}`} className="block" tabIndex={-1} aria-hidden>
        <div className="transition-transform duration-700 ease-out group-hover:-translate-y-2">
          <ProjectCollage project={project} flip={index % 2 === 1} compact />
        </div>
      </Link>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 id={`p-${project.slug}`} className="display text-5xl text-bone sm:text-6xl">
          <Link to={`/projets/${project.slug}`} className="bg-[length:0%_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_3px]" style={{ backgroundImage: `linear-gradient(${project.accent}, ${project.accent})` }}>
            {name}
          </Link>
        </h3>
        <p className="text-sm" style={{ color: project.accent }}>
          {c.kind}, {project.period}
          {project.inProgress && <span className="ml-2 rounded-full px-2 py-0.5 text-xs text-bone/80 ring-1 ring-bone/25">{tr('en cours', 'in progress')}</span>}
        </p>
      </div>
      <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-bone/80">{c.pitch}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink transition hover:brightness-110" style={{ background: project.accent }}>
            <ExternalLink className="h-4 w-4" aria-hidden /> {project.live.replace('https://', '')}
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm text-bone/80 ring-1 ring-bone/20 transition hover:text-bone hover:ring-bone/60">
            <Github className="h-4 w-4" aria-hidden /> {tr('Code', 'Code')}
          </a>
        )}
        <Link to={`/projets/${project.slug}`} className="inline-flex h-10 items-center rounded-full px-4 text-sm text-bone/80 underline-offset-4 hover:text-bone hover:underline">
          {tr('Étude de cas', 'Case study')}
        </Link>
      </div>
    </motion.article>
  );
}

export default function Showcase() {
  const tr = useT();
  return (
    <section id="projets" className="relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="titre-projets">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="titre-projets" className="display text-[17vw] leading-none text-bone sm:text-[11vw] lg:col-span-8">
            {tr('Réalisations', 'Selected work')}
          </h2>
          <p className="max-w-sm self-end text-lg text-bone/75 lg:col-span-4">
            {tr(
              'Projets clients, stages et projets personnels : sept réalisations, de l’idée à la mise en ligne.',
              'Client work, internships and personal projects: seven builds, from idea to launch.'
            )}
          </p>
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-24 lg:grid-cols-12">
          {SHOWCASE.map((p, i) => (
            <div key={p.slug} className={PLACEMENT[i % PLACEMENT.length]}>
              <ProjectTile project={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
