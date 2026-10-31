import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Testimonials from './Testimonials';
import {
  ArrowRight, Mail, Sparkles, Phone, Github, Linkedin,
} from 'lucide-react';
import type { TabId, DomainId } from '@/data/portfolio';

interface Props {
  onNavigate: (id: TabId) => void;
  onSelectDomain?: (id: DomainId) => void;
}

export default function Home({ onNavigate, onSelectDomain }: Props) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const { lang, t, tData } = useLanguage();

  // Auto-play carousel every 5 seconds
  useEffect(() => {
    if (carouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % tData.DOMAINS_META.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [carouselPaused, tData.DOMAINS_META.length]);

  const activeMeta = tData.DOMAINS_META[slideIndex];
  const activeData = tData.DOMAINS[activeMeta.id];

  const handleSelectSlide = (idx: number) => {
    setSlideIndex(idx);
    if (onSelectDomain) {
      onSelectDomain(tData.DOMAINS_META[idx].id);
    }
  };

  // Top 6 projects across all domains
  const featured = tData.DOMAINS_META.flatMap((d) =>
    tData.DOMAINS[d.id].projects.slice(0, 2).map((p) => ({ ...p, domain: d }))
  ).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-32">
      {/* 1. Hero Éditorial Auto-Carrousel */}
      <section className="relative min-h-[76vh] flex flex-col justify-between pt-8 pb-6 overflow-hidden select-none" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCarouselPaused(false); }}>
        
        {/* Top-Left Signature Monogram & Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 z-20 mb-4" style={{ animation: 'fadeUp 0.6s both' }}>
          <div className="flex items-center gap-3">
            <span className="font-bebas text-3xl font-bold tracking-wider text-white">
              {tData.PROFILE.firstName}<span className="text-violet-400">.</span>
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/70">
              {activeMeta.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
           
            <img
              src={tData.PROFILE.portrait}
              alt={tData.PROFILE.name}
              className="h-14 w-14 shrink-0 rounded-full border border-white/25 bg-slate-950 object-cover object-top shadow-glass sm:h-16 sm:w-16 md:h-18 md:w-18 lg:h-20 lg:w-20"
            />
          </div>
        </div>

        {/* Center Editorial Composition: Giant Background Typography */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-between">
          {/* Giant Background Typography */}
          <div
            key={`title-${activeMeta.id}`}
            className="absolute inset-y-0 left-0 right-0 flex flex-col justify-center items-start pointer-events-none z-0 transition-all duration-700 animate-fadeIn"
            aria-hidden="true"
          >
            <h1 className="editorial-title text-[clamp(5rem,28vw,11rem)] sm:text-[11rem] lg:text-[9rem] xl:text-[12rem] font-black text-stroke leading-[0.8] tracking-tight text-left uppercase opacity-75">
              {activeMeta.heroTitle1}
            </h1>
            <h1
              className="editorial-title w-full max-w-full break-words text-[clamp(2rem,14vw,4.2rem)] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9.5rem] xl:text-[10.5rem] font-black text-stroke-filled leading-[0.8] tracking-tight text-left uppercase opacity-85 -mt-4 sm:-mt-10"
              style={{ color: `${activeMeta.chip}dd` }}
            >
              {activeMeta.heroTitle2}
            </h1>
          </div>
        </div>

        {/* Bottom Asymmetric Grid: Indicator Bars + Description + Call-to-Actions */}
        <div className="relative z-20 mt-4 grid items-end gap-6 md:grid-cols-[1fr_auto]" style={{ animation: 'fadeUp 0.6s 0.3s both' }}>
          
          {/* Slide Indicator Bars */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {tData.DOMAINS_META.map((meta, idx) => (
                <button
                  key={meta.id}
                  onClick={() => handleSelectSlide(idx)}
                  className="group relative py-2 focus:outline-none"
                  title={meta.label}
                  aria-label={`${lang === 'fr' ? 'Afficher le profil' : 'Show profile'} ${meta.label}`}
                  aria-current={idx === slideIndex ? 'true' : undefined}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      idx === slideIndex
                        ? 'w-12 sm:w-16 shadow-glow'
                        : 'w-6 sm:w-8 bg-white/25 hover:bg-white/50'
                    }`}
                    style={
                      idx === slideIndex
                        ? { background: meta.chip, boxShadow: `0 0 16px ${meta.glow}` }
                        : {}
                    }
                  />
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-white/60 tracking-wider">
              0{slideIndex + 1} / 0{tData.DOMAINS_META.length} — <span style={{ color: activeMeta.chip }}>{activeMeta.short}</span>
            </span>
          </div>

          {/* Right Editorial Text Block */}
          <div className="max-w-md space-y-3.5 md:text-right">
            <div className="inline-flex items-center gap-2 text-2xl font-light md:justify-end" style={{ color: activeMeta.chip }}>
              <span className="text-3xl font-bold">↘</span>
            </div>
            <p className="text-sm leading-relaxed text-white/85 font-normal">
              {activeData.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <button
                onClick={() => {
                  if (onSelectDomain) onSelectDomain(activeMeta.id);
                  onNavigate('profiles');
                }}
                className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-ink-950 shadow-glow transition hover:scale-105"
                style={{ background: activeMeta.chip }}
              >
                {lang === 'fr' ? 'Explorer' : 'Explore'} {activeMeta.short} <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
              >
                <Mail className="h-4 w-4" /> {t('home_contact')}
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* 2. Profils preview */}
      <section className="mt-24">
        <h2 className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-white/50"
          style={{ animation: 'fadeUp 0.6s both' }}>
          {t('profiles_hero_subtitle')}
        </h2>
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:gap-5 lg:max-w-6xl lg:grid-cols-3">
          {tData.DOMAINS_META.map((tDomain, i) => {
            const Icon = tDomain.icon;
            return (
              <button key={tDomain.id} onClick={() => {
                if (onSelectDomain) onSelectDomain(tDomain.id);
                onNavigate('profiles');
              }}
                className="glass-card group relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-3.5 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:p-5 lg:aspect-auto lg:justify-start lg:p-6 lg:hover:-translate-y-2"
                style={{ animation: `fadeUp 0.6s ${i * 0.08}s both` }}>
                <div className="absolute -right-10 -top-10 hidden h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60 lg:block"
                  style={{ background: tDomain.chip }} />
                <span className="grid h-10 w-10 place-items-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl"
                  style={{ background: `${tDomain.chip}22`, border: `1px solid ${tDomain.chip}44` }}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: tDomain.chip }} />
                </span>
                <div className="mt-4 lg:mt-5">
                  <h3 className="text-sm font-semibold leading-snug text-white sm:text-base lg:text-lg">{tDomain.label}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60 sm:text-sm lg:mt-1">{tDomain.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium transition-transform group-hover:translate-x-1 sm:text-sm lg:mt-5"
                  style={{ color: tDomain.chip }}>
                  {lang === 'fr' ? 'Découvrir' : 'Discover'} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Projets phares */}
      <section className="mt-24">
        <div className="mb-8 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
            <ArrowRight className="h-3.5 w-3.5 text-fuchsia-300" /> {lang === 'fr' ? 'Réalisations' : 'Works'}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('home_featured_projects')}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <div key={p.title} className="glass-card group relative overflow-hidden p-5"
              style={{ animation: `fadeUp 0.6s ${i * 0.07}s both` }}>
              <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-30 blur-2xl"
                style={{ background: p.domain.chip }} />
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl text-lg"
                  style={{ background: `${p.domain.chip}22`, border: `1px solid ${p.domain.chip}44` }}>
                  {p.emoji}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                  <span className="text-[11px]" style={{ color: p.domain.chip }}>{p.domain.label}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-white/60">{p.results}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.map((tTag) => (
                  <span key={tTag} className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{ background: `${p.domain.chip}1a`, color: p.domain.chip }}>
                    {tTag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button onClick={() => onNavigate('profiles')}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white">
            {t('home_view_all_projects')} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 4. Compétences clés */}
      <section className="mt-24">
        <div className="mb-8 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" /> {lang === 'fr' ? 'Compétences' : 'Skills'}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hard & soft skills
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {['React', 'TypeScript', 'Node.js', 'Figma', 'Illustrator', 'Google Cloud',
            'Supabase', 'Branding', 'UI/UX', lang === 'fr' ? 'Maintenance IT' : 'IT Maintenance', 'Cloud Run', 'Tailwind',
            'Design Systems', 'Photoshop', 'PostgreSQL', 'CI/CD'].map((s, i) => (
            <span key={s} className="glass rounded-full px-4 py-2 text-sm text-white/80 transition hover:bg-white/15"
              style={{ animation: `fadeUp 0.5s ${i * 0.03}s both` }}>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* 5. Preuve sociale */}
      <Testimonials />

      {/* 6. Contact CTA */}
      <section className="mt-24">
        <div className="glass-card relative overflow-hidden p-10 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
          <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
            {lang === 'fr' ? 'Un projet en tête ?' : 'A project in mind?'}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base text-white/60">
            {lang === 'fr' 
              ? 'Je suis disponible pour des missions freelance et des collaborations. Parlons-en.' 
              : 'I am available for freelance missions and collaborations. Let\'s talk.'}
          </p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-sky-400 px-6 py-3 text-sm font-semibold text-ink-950 shadow-glow transition hover:scale-105">
              <Mail className="h-4 w-4" /> {t('home_contact')}
            </button>
            <a href={`mailto:${tData.PROFILE.email}`}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition hover:bg-white/15">
              {tData.PROFILE.email}
            </a>
          </div>
          <div className="relative mt-6 flex justify-center gap-4">
            <a href={tData.PROFILE.links.github} target="_blank" rel="noreferrer" className="text-white/60 transition hover:text-white">
              <Github className="h-5 w-5" />
            </a>
            <a href={tData.PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="text-white/60 transition hover:text-white">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={`tel:${tData.PROFILE.phone}`} className="text-white/60 transition hover:text-white">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
