import { useLanguage } from '@/context/LanguageContext';
import SectionHeader from './SectionHeader';
import {
  Download, Award, Sparkles, Briefcase, ArrowRight, Code2, GraduationCap, Wrench,
} from 'lucide-react';
import type { TabId } from '@/data/portfolio';

interface Props {
  onNavigate: (id: TabId) => void;
}

export default function About({ onNavigate }: Props) {
  const { lang, t, tData } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-32">
      {/* Hero: portrait + résumé */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex items-center justify-center py-4" style={{ animation: 'fadeIn 0.8s both' }}>
          <div className="relative inline-block w-full overflow-hidden text-center group">
            <div className="relative inline-block transition-transform duration-500 group-hover:scale-105">
              <div aria-hidden="true" className="pointer-events-none absolute inset-[4%] z-0 rounded-[2rem] bg-white/[0.025] backdrop-blur-[3px]" />
              <span aria-hidden="true" className="pointer-events-none absolute right-[4%] top-[4%] z-20 h-16 w-16 rounded-tr-3xl border-r-2 border-t-2 border-violet-200/35 sm:h-20 sm:w-20" />
              <span aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[8%] z-20 h-10 w-10 rounded-tr-2xl border-r border-t border-violet-200/25 sm:h-12 sm:w-12 sm:rounded-tr-3xl" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-[4%] left-[4%] z-20 h-16 w-16 rounded-bl-3xl border-b-2 border-l-2 border-sky-200/35 sm:h-20 sm:w-20" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-[8%] left-[8%] z-20 h-10 w-10 rounded-bl-2xl border-b border-l border-sky-200/25 sm:h-12 sm:w-12 sm:rounded-bl-3xl" />
              <img src={tData.PROFILE.portrait} alt={tData.PROFILE.name} loading="lazy"
                className="relative z-10 w-[115%] max-w-none object-contain drop-shadow-[0_8px_32px_rgba(168,85,247,0.25)] sm:w-[110%]"
                style={{ maskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.4) 5%, black 40%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.4) 15%, black 40%)' }} />
            </div>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80"
            style={{ animation: 'fadeUp 0.6s both' }}>
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" /> {t('about_title')}
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl"
            style={{ animation: 'fadeUp 0.6s 0.05s both' }}>
            {tData.PROFILE.name}
          </h1>
          <p className="mt-1 text-lg text-white/60">{tData.PROFILE.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75"
            style={{ animation: 'fadeUp 0.6s 0.1s both' }}>
            {tData.PROFILE.resume}
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            {tData.PROFILE.bio}
          </p>
          <div className="mt-6 flex flex-wrap gap-3" style={{ animation: 'fadeUp 0.6s 0.15s both' }}>
            <a href={tData.PROFILE.cvUrl} download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-glow transition hover:scale-105">
              <Download className="h-4 w-4" /> {t('about_download_cv')}
            </a>
            <button onClick={() => onNavigate('profiles')}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15">
              {t('about_view_profiles')} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CV / Parcours */}
      <section className="mt-24">
        <SectionHeader icon={Briefcase} label={t('about_timeline')} title={t('about_cv_title')}
          subtitle={t('about_cv_subtitle')}
          accent="from-violet-400 via-fuchsia-400 to-sky-400" chip="#a78bfa" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 sm:left-1/2" />
          <div className="space-y-8">
            {tData.TIMELINE.map((item, i) => (
              <div key={i}
                className={`relative flex flex-col gap-2 sm:flex-row sm:items-center ${i % 2 ? 'sm:flex-row-reverse' : ''}`}
                style={{ animation: `fadeUp 0.6s ${i * 0.1}s both` }}>
                <div className="sm:w-1/2" />
                <div className="absolute left-4 top-1.5 grid h-3 w-3 place-items-center rounded-full bg-violet-400 shadow-glow sm:left-1/2 sm:-translate-x-1/2" />
                <div className={`glass-card ml-10 p-5 sm:ml-0 sm:w-1/2 ${i % 2 ? 'sm:ml-0' : 'sm:ml-0'}`}>
                  <span className="text-xs font-semibold text-violet-300">{item.year}</span>
                  <h3 className="mt-1 text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-white/50">{item.org}</p>
                  <p className="mt-2 text-sm text-white/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & diplômes */}
      <section className="mt-24">
        <SectionHeader icon={Award} label={lang === 'fr' ? 'Distinctions' : 'Awards'} title={t('about_certifications')}
          subtitle={t('about_certifications_subtitle')}
          accent="from-violet-400 via-fuchsia-400 to-sky-400" chip="#a78bfa" />
        <div
          role="list"
          aria-label={lang === 'fr' ? 'Certifications et diplômes' : 'Certifications and degrees'}
          className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {tData.CERTIFICATIONS.map((c, i) => {
            const inProgress = c.status === 'in_progress';
            return (
              <article key={c.title} role="listitem"
                className={`glass-card flex min-w-0 items-center gap-3 p-3 sm:block sm:p-5 ${inProgress ? 'border-dashed' : ''}`}
                style={{ animation: `fadeUp 0.6s ${i * 0.08}s both` }}>
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-xl sm:h-12 sm:w-12 ${inProgress ? 'bg-amber-300/10' : 'bg-violet-400/15'}`}
                  style={{ border: inProgress ? '1px dashed rgba(252,211,77,0.4)' : '1px solid rgba(167,139,250,0.3)' }}>
                  {c.emoji}
                </span>
                <div className="min-w-0 flex-1 sm:mt-3">
                  <h3 className="text-sm font-semibold leading-snug text-white">{c.title}</h3>
                  <p className="mt-1 text-xs text-white/50">{c.org}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold sm:mt-3 sm:inline-block ${inProgress ? 'bg-amber-300/10 text-amber-200' : 'bg-violet-400/10 text-violet-200'}`}>
                  {inProgress ? (lang === 'fr' ? 'En cours' : 'In progress') : c.year}
                </span>
              </article>
            );
          })}
        </div>
      </section>

      {/* Boîte à outils */}
      <section className="mt-24">
        <SectionHeader icon={Wrench} label={lang === 'fr' ? 'Outils' : 'Tools'} title={lang === 'fr' ? 'Ma boîte à outils' : 'My toolbox'}
          subtitle={lang === 'fr' ? 'Les logiciels et services que j’utilise au quotidien.' : 'The software and services I use day to day.'}
          accent="from-violet-400 via-fuchsia-400 to-sky-400" chip="#a78bfa" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tData.TOOLBOX.map((group, i) => (
            <div key={group.title} className="glass-card p-5"
              style={{ animation: `fadeUp 0.6s ${i * 0.07}s both` }}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.tools.map((tool) => (
                  <li key={tool} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/80">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Soft skills */}
      <section className="mt-24">
        <SectionHeader icon={GraduationCap} label="Soft Skills" title={lang === 'fr' ? 'Compétences relationnelles' : 'Interpersonal Skills'}
          subtitle={t('about_soft_skills_subtitle')}
          accent="from-violet-400 via-fuchsia-400 to-sky-400" chip="#a78bfa" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tData.SOFT_SKILLS.map((s, i) => (
            <div key={s.name} className="glass-card p-5"
              style={{ animation: `fadeUp 0.6s ${i * 0.07}s both` }}>
              <h3 className="text-sm font-semibold text-white">{s.name}</h3>
              <p className="mt-1 text-sm text-white/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Domain preview */}
      <section className="mt-24">
        <SectionHeader icon={Code2} label={t('profiles_title')} title={t('about_expertise_title')}
          subtitle={t('about_expertise_subtitle')}
          accent="from-violet-400 via-fuchsia-400 to-sky-400" chip="#a78bfa" />
        <div className="-mx-4 flex snap-x snap-mandatory touch-pan-x gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
          {tData.DOMAINS_META.map((d, i) => {
            const Icon = d.icon;
            return (
              <button key={d.id} onClick={() => onNavigate('profiles')}
                className="glass-card min-w-[30%] snap-start group p-5 text-left transition hover:-translate-y-1 hover:bg-white/10 sm:min-w-0"
                style={{ animation: `fadeUp 0.6s ${i * 0.06}s both` }}>
                <span className="grid h-10 w-10 place-items-center rounded-2xl"
                  style={{ background: `${d.chip}22`, border: `1px solid ${d.chip}44` }}>
                  <Icon className="h-5 w-5" style={{ color: d.chip }} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-white">{d.short}</h3>
                <p className="mt-1 text-xs text-white/50">{d.tagline}</p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
