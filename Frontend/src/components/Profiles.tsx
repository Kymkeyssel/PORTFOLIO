import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import SkillChart from './SkillChart';
import ServiceCard from './ServiceCard';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';
import Testimonials from './Testimonials';
import { ArrowRight, ArrowLeft, Mail, MapPin } from 'lucide-react';
import type { DomainId, TabId } from '@/data/portfolio';

interface Props {
  onNavigate: (id: TabId) => void;
  activeDomain: DomainId | null;
  onSelectDomain: (id: DomainId) => void;
}

export default function Profiles({ onNavigate, activeDomain, onSelectDomain }: Props) {
  const [domain, setDomain] = useState<DomainId | null>(activeDomain);
  const [scrolled, setScrolled] = useState(false);
  const { lang, t, tData } = useLanguage();

  // Sync with navbar dropdown selection
  useEffect(() => {
    if (activeDomain) setDomain(activeDomain);
  }, [activeDomain]);

  // Detect scroll for sticky sub-nav
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectDomain = (id: DomainId) => {
    setDomain(id);
    onSelectDomain(id);
  };

  if (domain) {
    const meta = tData.DOMAINS_META.find((d) => d.id === domain)!;
    const data = tData.DOMAINS[domain];
    const Icon = meta.icon;
    return (
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        {/* Back + sub-nav */}
        <div 
  className={`sticky top-20 z-40 mx-auto w-full max-w-full rounded-xl px-2 py-2 transition-all duration-500 sm:w-fit sm:px-4 ${
    scrolled
      ? 'shadow-glass border border-white/20'
      : 'glass border border-white/10'
  }`}
  style={scrolled && domain ? { 
    background: `${meta.chip}99`, 
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)'
  } : {}}
>
          <div className="flex flex-nowrap items-center justify-between gap-x-1 sm:justify-center sm:gap-x-4">
            <button onClick={() => { setDomain(null); onNavigate('profiles'); }}
              aria-label={t('profiles_subnav_all')}
              title={t('profiles_subnav_all')}
              className="inline-flex shrink-0 items-center gap-1 rounded-full px-1 py-1.5 text-[11px] text-white/70 transition hover:text-white sm:gap-2 sm:px-3 sm:text-xs">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t('profiles_subnav_all')}</span>
            </button>
            <div className="flex flex-nowrap items-center justify-center gap-0 sm:gap-1">
              {tData.DOMAINS_META.map((d) => (
                <button key={d.id} onClick={() => selectDomain(d.id)}
                  className={`shrink-0 rounded-full px-1 py-1.5 text-[9px] font-medium transition sm:px-3 sm:text-xs ${
                    d.id === domain ? 'text-ink-950' : 'text-white/70 hover:text-white'
                  }`}
                  style={d.id === domain ? { background: d.chip, boxShadow: `0 0 16px ${d.glow}` } : {}}>
                  {d.short}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero with 3D + portrait positioned per domain */}
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ background: `${meta.chip}1a`, color: meta.chip, border: `1px solid ${meta.chip}33` }}>
              <Icon className="h-3.5 w-3.5" /> {meta.label}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              style={{ animation: 'fadeUp 0.6s both' }}>
              <span className={`text-gradient bg-gradient-to-r ${meta.accent}`}>{meta.tagline}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/70">{data.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${tData.PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:scale-105"
                style={{ background: meta.chip, boxShadow: `0 0 24px ${meta.glow}` }}>
                <Mail className="h-4 w-4" /> {t('profiles_project_cta_btn')}
              </a>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white/70">
                <MapPin className="h-4 w-4" /> {tData.PROFILE.location}
              </span>
            </div>
          </div>

          {/* Domain Hero Card with Portrait Showcase */}
          <div className="relative flex items-center justify-center py-6" style={{ animation: 'fadeIn 0.8s 0.2s both' }}>
            <div className="relative inline-block w-full max-w-[560px] text-center group">
              <div className="relative inline-block transition-transform duration-500 group-hover:scale-105">
                <img src={tData.PROFILE.portrait} alt={tData.PROFILE.name} loading="lazy"
                  className="w-full max-w-full object-contain drop-shadow-[0_8px_32px_rgba(168,85,247,0.25)]"
                  style={{ maskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.4) 15%, black 40%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.4) 15%, black 40%)' }} />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: meta.chip }} />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {t('profiles_hero_title')}{meta.short}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="mt-20">
          <SectionHeader icon={Icon} label="Services" title={t('services_title')}
            subtitle={t('services_subtitle')}
            accent={meta.accent} chip={meta.chip} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.services.map((s, i) => (
              <ServiceCard key={s.title} {...s} chip={meta.chip} index={i} />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-20">
          <SectionHeader icon={Icon} label="Compétences" title={t('skills_title')}
            subtitle={t('skills_subtitle')}
            accent={meta.accent} chip={meta.chip} />
          <SkillChart skills={data.skills} chip={meta.chip} domain={domain} />
          <div className="mt-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
              {lang === 'fr' ? 'Outils du quotidien' : 'Everyday tools'}
            </p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {data.tools.map((tool) => (
                <li key={tool} className="rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{ background: `${meta.chip}1a`, color: meta.chip, border: `1px solid ${meta.chip}33` }}>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects (case studies) */}
        <section className="mt-20">
          <SectionHeader icon={ArrowRight} label="Études de cas" title={t('projects_title')}
            subtitle={t('projects_subtitle')}
            accent={meta.accent} chip={meta.chip} />
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} chip={meta.chip} index={i} />
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* CTA contact */}
        <section className="mt-20 text-center">
          <div className="glass-card mx-auto max-w-2xl p-8" style={{ animation: 'fadeUp 0.6s both' }}>
            <h3 className="text-2xl font-bold text-white">{t('profiles_project_cta_title')}</h3>
            <p className="mt-2 text-sm text-white/60">{t('profiles_project_cta_desc')}</p>
            <button onClick={() => onNavigate('contact')}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink-950 transition hover:scale-105"
              style={{ background: meta.chip, boxShadow: `0 0 24px ${meta.glow}` }}>
              {t('profiles_project_cta_btn')} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Landing: domain cards (Contact card removed)
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <div className="mb-12 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
          <ArrowRight className="h-3.5 w-3.5 text-fuchsia-300" /> {t('profiles_title')}
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          <span className="text-gradient bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400">
            {t('profiles_hero_subtitle')}
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-white/60">
          {t('profiles_hero_desc')}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tData.DOMAINS_META.map((d, i) => {
          const Icon = d.icon;
          return (
            <button key={d.id} onClick={() => selectDomain(d.id)}
              className="glass-card group relative overflow-hidden p-7 text-left transition-all duration-300 hover:-translate-y-2 hover:bg-white/10"
              style={{ animation: `fadeUp 0.6s ${i * 0.08}s both` }}>
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                style={{ background: d.chip }} />
              <span className="grid h-14 w-14 place-items-center rounded-2xl"
                style={{ background: `${d.chip}22`, border: `1px solid ${d.chip}44` }}>
                <Icon className="h-7 w-7" style={{ color: d.chip }} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">{d.label}</h3>
              <p className="mt-1 text-sm text-white/60">{d.tagline}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium transition-transform group-hover:translate-x-1"
                style={{ color: d.chip }}>
                {t('profiles_explore')} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

