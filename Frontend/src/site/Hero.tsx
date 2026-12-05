import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import ProximityName from './ProximityName';
import HeroPortrait from './HeroPortrait';
import { useT } from './useT';

// Whole taglines that rotate in the hero: lead + highlighted verb on line 1, the rest on line 2.
const LINES = {
  fr: [
    { lead: 'Je ', w: 'développe', c: '#B8A9FF', rest: 'vos idées, de bout en bout.' },
    { lead: 'Je ', w: 'dessine', c: '#FF8FB8', rest: 'des identités visuelles qui marquent.' },
    { lead: 'Je ', w: 'conçois', c: '#A7F0FF', rest: 'des interfaces claires et faciles à utiliser.' },
    { lead: 'Je ', w: 'déploie', c: '#7CC4FF', rest: 'vos applications, sécurisées et prêtes à grandir.' },
    { lead: 'J’', w: 'automatise', c: '#C792FF', rest: 'vos tâches répétitives grâce à l’IA.' },
  ],
  en: [
    { lead: 'I ', w: 'build', c: '#B8A9FF', rest: 'your ideas, end to end.' },
    { lead: 'I ', w: 'design', c: '#FF8FB8', rest: 'visual identities people remember.' },
    { lead: 'I ', w: 'craft', c: '#A7F0FF', rest: 'clear interfaces that are easy to use.' },
    { lead: 'I ', w: 'deploy', c: '#7CC4FF', rest: 'your apps, secure and ready to grow.' },
    { lead: 'I ', w: 'automate', c: '#C792FF', rest: 'your repetitive tasks with AI.' },
  ],
};

/** Greeting based on the visitor's own clock. */
function greeting(lang: string, h = new Date().getHours()) {
  if (lang === 'en') return h >= 5 && h < 12 ? 'Good morning' : h >= 5 && h < 18 ? 'Good afternoon' : 'Good evening';
  return h >= 5 && h < 18 ? 'Bonjour' : 'Bonsoir';
}

export default function Hero() {
  const { lang, tData } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const lines = LINES[lang];
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -160]);
  const nameSkew = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -6]);
  const asideY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), 3800);
    return () => clearInterval(id);
  }, [lines.length, reduce]);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-10 pt-24 sm:justify-end sm:px-8 sm:pb-14 sm:pt-32 lg:justify-start lg:pt-28">
      {/* Portrait on the right, in a morphing organic frame */}
      <motion.div
        style={{ y: asideY }}
        className="absolute right-6 top-28 hidden w-[clamp(220px,24vw,380px)] sm:block sm:top-32 lg:right-[13vw]"
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroPortrait location={tData.PROFILE.location.split('·')[0].trim()} />
        <p className="mt-10 max-w-[20rem] text-[15px] leading-relaxed text-bone/80">
          {tr(
            'Je conçois et je construis des produits numériques complets, du logo au déploiement cloud.',
            'I design and build complete digital products, from logo to cloud deployment.'
          )}
        </p>
      </motion.div>

      {/* Mobile: same portrait, smaller, on the right beside the name (the name sits on top of it) */}
      <motion.div
        className="pointer-events-none relative z-0 -mb-[16vw] ml-auto mr-1 w-[46vw] max-w-[240px] sm:hidden"
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroPortrait compact location={tData.PROFILE.location.split('·')[0].trim()} />
      </motion.div>

      <div className="lg:mt-[9vh] lg:pl-[7vw]">
      <motion.p
        style={{ y: nameY }}
        className="relative z-10 mb-2 flex items-center gap-3 pl-[0.4vw] text-lg text-bone/85 sm:mb-0 sm:text-2xl"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="h-px w-10 bg-lilac sm:w-16" aria-hidden />
        <span className="display-wide">
          {greeting(lang)}
          <motion.span
            className="ml-2 inline-block origin-[70%_70%]"
            animate={reduce ? undefined : { rotate: [0, 16, -8, 16, 0] }}
            transition={{ delay: 1, duration: 1.4 }}
            aria-hidden
          >
            👋
          </motion.span>
          <span className="text-smoke">, {tr('je suis', 'I’m')}</span>
        </span>
      </motion.p>

      <motion.h1 style={{ y: nameY, skewY: nameSkew }} className="relative z-10 origin-bottom-left">
        <span className="sr-only">Keyssel Ymele, {tData.PROFILE.role}</span>
        <ProximityName text="KEYSSEL" className="text-[20vw] text-bone sm:text-[14.5vw]" />
        <span className="flex flex-wrap items-end gap-x-[3vw]">
          <ProximityName text="YMELE" delay={0.25} className="ml-[10vw] text-[20vw] text-bone/25 sm:ml-[16vw] sm:text-[14.5vw]" />
        </span>
      </motion.h1>
          <p className="relative z-10 mt-6 grid display-wide text-3xl text-bone sm:text-5xl lg:mt-4 lg:text-[3.2vw]" aria-live="off">
            {/* Every line is laid out invisibly in the same cell so the block keeps the height of the longest one. */}
            {lines.map((l) => (
              <span key={`ghost-${l.w}`} className="invisible col-start-1 row-start-1" aria-hidden>
                {l.lead}{l.w}
                <span className="block">{l.rest}</span>
              </span>
            ))}
            <span className="col-start-1 row-start-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={lines[i % lines.length].w}
                  className="block"
                  initial={{ y: '40%', opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: '-40%', opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {lines[i % lines.length].lead}
                  <span style={{ color: lines[i % lines.length].c }}>{lines[i % lines.length].w}</span>
                  <span className="block text-bone/60">{lines[i % lines.length].rest}</span>
                </motion.span>
              </AnimatePresence>
            </span>
          </p>
      </div>

      <div className="relative z-10 mt-8 flex flex-col gap-6 lg:mt-auto lg:flex-row lg:items-end lg:justify-end">

        <div className="flex flex-wrap gap-3 lg:mb-10 lg:mr-[14vw]">
          <a
            href="#projets"
            className="group relative inline-flex h-14 items-center overflow-hidden rounded-full bg-bone px-7 font-semibold text-ink"
          >
            <span className="absolute inset-0 -translate-x-full bg-lilac transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative">{tr('Voir mes projets', 'See my work')}</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex h-14 items-center rounded-full px-7 font-semibold text-bone ring-1 ring-bone/30 transition hover:ring-bone"
          >
            {tr('Démarrer un projet', 'Start a project')}
          </Link>
        </div>
      </div>
    </section>
  );
}
