import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import ProximityName from './ProximityName';
import HeroPortrait from './HeroPortrait';
import { useT } from './useT';

const VERBS = {
  fr: [
    { w: 'développe', c: '#B8A9FF' },
    { w: 'dessine', c: '#FF8FB8' },
    { w: 'prototype', c: '#A7F0FF' },
    { w: 'déploie', c: '#7CC4FF' },
    { w: 'automatise', c: '#C792FF' },
  ],
  en: [
    { w: 'build', c: '#B8A9FF' },
    { w: 'design', c: '#FF8FB8' },
    { w: 'prototype', c: '#A7F0FF' },
    { w: 'deploy', c: '#7CC4FF' },
    { w: 'automate', c: '#C792FF' },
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
  const verbs = VERBS[lang];
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -160]);
  const nameSkew = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -6]);
  const asideY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % verbs.length), 2200);
    return () => clearInterval(id);
  }, [verbs.length, reduce]);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-32 sm:px-8 sm:pb-14 lg:justify-start lg:pt-28">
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

      <div className="lg:pl-[7vw]">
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
          <p className="relative z-10 mt-6 display-wide text-3xl text-bone sm:text-5xl lg:mt-4 lg:text-[3.2vw]" aria-live="off">
            {tr('Je ', 'I ')}
            <span className="relative inline-block h-[1.05em] min-w-[6ch] overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={verbs[i].w}
                  className="inline-block"
                  style={{ color: verbs[i].c }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {verbs[i].w}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block text-bone/60">{tr('vos idées, de bout en bout.', 'your ideas, end to end.')}</span>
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
