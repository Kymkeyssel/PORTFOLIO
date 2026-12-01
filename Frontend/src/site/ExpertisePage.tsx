import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import type { DomainId } from '@/data/portfolio';
import { SHOWCASE } from '@/data/projects';
import Domains from './Domains';
import ContactBand from './ContactBand';
import { ProjectTile } from './Showcase';
import NotFound from './NotFound';
import { useT } from './useT';

const SERVICE_OFFSETS = ['lg:mt-0', 'lg:mt-28', 'lg:-mt-6', 'lg:mt-20'];

export default function ExpertisePage() {
  const { domain } = useParams();
  const { tData } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();

  if (!domain) {
    return (
      <div className="pt-24">
        <Domains />
        <ContactBand />
      </div>
    );
  }

  const meta = tData.DOMAINS_META.find((d) => d.id === domain);
  if (!meta) return <NotFound />;
  const data = tData.DOMAINS[domain as DomainId];
  const Icon = meta.icon;
  const featured = SHOWCASE.filter((p) => p.domains.includes(domain));
  const others = tData.DOMAINS_META.filter((d) => d.id !== domain);

  return (
    <div style={{ ['--accent' as string]: meta.chip }}>
      {/* Domain hero */}
      <section className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto max-w-[1400px]">
          <nav aria-label={tr('Autres expertises', 'Other expertise')} className="flex flex-wrap gap-2">
            <Link to="/expertises" className="rounded-full px-3 py-1.5 text-sm text-bone/60 ring-1 ring-bone/15 hover:text-bone">
              {tr('Toutes', 'All')}
            </Link>
            {others.map((d) => (
              <Link key={d.id} to={`/expertises/${d.id}`} className="rounded-full px-3 py-1.5 text-sm text-bone/70 ring-1 ring-bone/15 transition hover:text-bone" style={{ boxShadow: `inset 0 -2px 0 ${d.chip}` }}>
                {d.short}
              </Link>
            ))}
          </nav>

          <div className="mt-14 flex items-start gap-4">
            <Icon className="mt-3 h-8 w-8 shrink-0 sm:h-12 sm:w-12" style={{ color: meta.chip }} aria-hidden />
            <h1 className="display text-[15vw] leading-[0.85] text-bone sm:text-[9vw]">{meta.label}</h1>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <p className="display-wide text-3xl sm:text-4xl lg:col-span-5" style={{ color: meta.chip }}>
              {meta.tagline}
            </p>
            <div className="shard hairline p-7 [--cut:26px] lg:col-span-6 lg:col-start-7 lg:-mt-6">
              <p className="text-lg leading-relaxed text-bone/85">{data.intro}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools marquee */}
      {data.tools?.length > 0 && (
        <section aria-label={tr('Outils', 'Tools')} className="relative -rotate-2 overflow-hidden border-y border-bone/10 bg-ink/50 py-5 backdrop-blur">
          <div className={`flex w-max gap-10 whitespace-nowrap ${reduce ? '' : 'animate-[marquee_28s_linear_infinite]'}`}>
            {[...data.tools, ...data.tools].map((tool, i) => (
              <span key={i} className="display-wide text-3xl text-bone/80 sm:text-4xl" aria-hidden={i >= data.tools.length}>
                {tool}
                <span className="ml-10 inline-block h-2 w-2 rotate-45 align-middle" style={{ background: meta.chip }} />
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Skills: weight and width of each word follow the level */}
      <section className="px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="titre-competences">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="titre-competences" className="display text-6xl text-bone sm:text-7xl">{tr('Compétences', 'Skills')}</h2>
          <p className="mt-3 max-w-md text-bone/65">
            {tr('Plus le mot est épais, plus la maîtrise est forte.', 'The bolder the word, the stronger the skill.')}
          </p>
          <ul className="mt-12 flex flex-wrap items-end gap-x-10 gap-y-8">
            {data.skills.map((s, i) => {
              const w = Math.round(250 + (s.level / 100) * 550);
              const wd = (75 + (s.level / 100) * 25).toFixed(1);
              return (
                <motion.li
                  key={s.name}
                  className="group relative"
                  style={{ marginTop: i % 3 === 1 ? 32 : 0 }}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                >
                  <span
                    className="block text-4xl leading-none text-bone sm:text-6xl"
                    style={{ fontVariationSettings: `'opsz' 96, 'wght' ${w}, 'wdth' ${wd}`, letterSpacing: '-0.03em' }}
                  >
                    {s.name}
                  </span>
                  <span className="mt-2 flex items-center gap-3 text-sm text-bone/60">
                    <span className="relative h-[3px] w-24 overflow-hidden bg-bone/10" aria-hidden>
                      <motion.span
                        className="absolute inset-y-0 left-0"
                        style={{ background: meta.chip }}
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                      />
                    </span>
                    <span>{s.blurb}</span>
                    <span className="sr-only">{`${s.level} %`}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32" aria-labelledby="titre-services">
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-12">
          <h2 id="titre-services" className="display text-6xl text-bone sm:text-7xl lg:col-span-4">
            {tr('Ce que je vous propose', 'What I offer')}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {data.services.map((s, i) => (
              <li key={s.title} className={`shard hairline p-7 [--cut:24px] ${SERVICE_OFFSETS[i % 4]}`}>
                <p className="display-wide text-2xl text-bone">{s.title}</p>
                <p className="mt-2 text-bone/75">{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What I did in this domain */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32" aria-labelledby="titre-cas">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="titre-cas" className="display text-6xl text-bone sm:text-7xl">
            {tr('Dans ce domaine', 'In this field')}
          </h2>
          <ol className="mt-12 space-y-4">
            {data.projects.map((p, i) => (
              <motion.li
                key={p.title}
                className="grid gap-4 border-t border-bone/15 py-6 lg:grid-cols-12"
                style={{ marginLeft: `min(${(i % 3) * 4}vw, ${(i % 3) * 56}px)` }}
                initial={reduce ? false : { opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
              >
                <div className="lg:col-span-4">
                  <p className="display-wide text-2xl text-bone sm:text-3xl">{p.title}</p>
                  <p className="mt-1 text-sm" style={{ color: meta.chip }}>
                    {p.kind}
                    {p.status === 'in_progress' && ` · ${tr('en cours', 'in progress')}`}
                  </p>
                </div>
                <p className="text-bone/70 lg:col-span-4">{p.context}</p>
                <div className="lg:col-span-4">
                  <p className="text-bone/85">{p.approach}</p>
                  <p className="mt-2 text-sm text-bone/60">{p.results}</p>
                  {p.links?.demo && (
                    <a href={p.links.demo} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm underline underline-offset-4" style={{ textDecorationColor: meta.chip }}>
                      {p.links.demo.replace('https://', '')}
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="px-5 pb-24 sm:px-8" aria-labelledby="titre-lies">
          <div className="mx-auto max-w-[1400px]">
            <h2 id="titre-lies" className="display text-5xl text-bone/60 sm:text-6xl">
              {tr('Projets liés', 'Related projects')}
            </h2>
            <div className="mt-14 grid gap-x-12 gap-y-20 lg:grid-cols-2">
              {featured.map((p, i) => (
                <div key={p.slug} className={i % 2 === 1 ? 'lg:mt-32' : ''}>
                  <ProjectTile project={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand />
      
    </div>
  );
}
