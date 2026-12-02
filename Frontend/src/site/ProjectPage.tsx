import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { SHOWCASE } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';
import ProjectCollage from './ProjectCollage';
import NotFound from './NotFound';
import { useT } from './useT';

export default function ProjectPage() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();
  const index = SHOWCASE.findIndex((p) => p.slug === slug);
  if (index < 0) return <NotFound />;
  const p = SHOWCASE[index];
  const c = p[lang];
  const next = SHOWCASE[(index + 1) % SHOWCASE.length];

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <Link to="/#projets" className="text-sm text-bone/65 underline-offset-4 hover:text-bone hover:underline">
          {tr('Toutes les réalisations', 'All work')}
        </Link>
        <p className="mt-10 text-sm" style={{ color: p.accent }}>
          {c.kind}, {p.period}
        </p>
        <h1 className="display text-[16vw] leading-[0.85] text-bone sm:text-[10vw]">{lang === 'en' && p.slug === 'identites-visuelles' ? 'Visual identities' : p.name}</h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="display-wide text-3xl text-bone sm:text-4xl lg:col-span-7">{c.pitch}</p>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:col-start-9">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-bone px-6 font-semibold text-ink hover:bg-lilac">
                <Github className="h-4 w-4" aria-hidden /> {tr('Voir le code', 'View the code')}
              </a>
            )}
            {p.live ? (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-ink" style={{ background: p.accent }}>
                <ExternalLink className="h-4 w-4" aria-hidden /> {p.live.replace('https://', '')}
              </a>
            ) : p.inProgress ? (
              <span className="inline-flex h-12 items-center rounded-full px-5 text-sm text-smoke ring-1 ring-bone/15">
                {tr('En cours de réalisation', 'In progress')}
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-20">
          <ProjectCollage project={p} />
        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-12">
          <section className="shard hairline p-8 [--cut:28px] lg:col-span-5">
            <h2 className="display text-4xl text-bone">{tr('Le contexte', 'The context')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-bone/80">{c.context}</p>
          </section>
          <section className="shard hairline p-8 [--cut:28px] lg:col-span-6 lg:col-start-7 lg:mt-24">
            <h2 className="display text-4xl text-bone">{tr('Ce que j’ai développé', 'What I built')}</h2>
            {c.team && (
              <p className="mt-4 border-l-2 pl-4 text-sm leading-relaxed text-bone/70" style={{ borderColor: p.accent }}>
                {c.team}
              </p>
            )}
            <ul className="mt-4 space-y-3 text-lg text-bone/80">
              {c.role.map((r) => (
                <li key={r} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-3 shrink-0" style={{ background: p.accent }} aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </section>
          <section className="lg:col-span-8 lg:col-start-3">
            <h2 className="display text-4xl text-bone">{tr('Le résultat', 'The outcome')}</h2>
            <p className="display-wide mt-4 text-3xl text-bone/90">{c.outcome}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full px-3 py-1 text-sm text-bone/85 ring-1 ring-bone/20">{s}</li>
              ))}
            </ul>
          </section>
        </div>

        {p.shots?.detail && (
          <motion.figure
            className="mt-24 overflow-hidden [clip-path:polygon(56px_0,100%_0,100%_calc(100%-56px),calc(100%-56px)_100%,0_100%,0_56px)]"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
          >
            <img src={p.shots.detail} alt={tr(`Autre écran de ${p.name}`, `Another ${p.name} screen`)} loading="lazy" width={1440} height={900} className="w-full" />
          </motion.figure>
        )}

        <Link to={`/projets/${next.slug}`} className="group mt-32 block border-t border-bone/15 pt-8">
          <span className="text-sm text-bone/60">{tr('Projet suivant', 'Next project')}</span>
          <span className="display mt-2 block text-[16vw] leading-none text-bone/30 transition-colors duration-500 group-hover:text-bone sm:text-[10vw]">
            {next.name}
          </span>
        </Link>
      </div>
    </article>
  );
}
