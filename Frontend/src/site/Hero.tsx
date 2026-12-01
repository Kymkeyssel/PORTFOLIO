import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import ProximityName from './ProximityName';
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
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-32 sm:px-8 sm:pb-14">
      {/* Right-hand statement, offset high to leave the 3D scene breathing in the middle */}
      <motion.div
        style={{ y: asideY }}
        className="absolute right-5 top-28 max-w-[22rem] sm:right-8 sm:top-36 lg:right-[6vw]"
        initial={reduce ? false : { opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="shard hairline p-6 [--cut:22px]">
          <p className="flex items-center gap-2 text-sm text-bone/80">
            <span className="h-2 w-2 animate-pulseDot rounded-full bg-[#5BD68A]" aria-hidden />
            {tr('Disponible pour de nouveaux projets', 'Available for new projects')}
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-bone/90">
            {tr(
              'Je conçois et je construis des produits numériques complets, du logo au déploiement cloud.',
              'I design and build complete digital products, from logo to cloud deployment.'
            )}
          </p>
          <p className="mt-3 text-sm text-smoke">{tData.PROFILE.location.split('·')[0].trim()}</p>
        </div>
      </motion.div>

      <motion.h1 style={{ y: nameY, skewY: nameSkew }} className="relative z-10 origin-bottom-left">
        <span className="sr-only">Keyssel Ymele, {tData.PROFILE.role}</span>
        <ProximityName text="KEYSSEL" className="text-[24vw] text-bone sm:text-[19vw]" />
        <span className="flex flex-wrap items-end gap-x-[3vw]">
          <ProximityName text="YMELE" delay={0.25} className="ml-[12vw] text-[24vw] text-bone/25 sm:ml-[22vw] sm:text-[19vw]" />
        </span>
      </motion.h1>

      <div className="relative z-10 mt-6 flex flex-col gap-6 sm:mt-2 lg:flex-row lg:items-end lg:justify-between">
        <p className="display-wide text-3xl text-bone sm:text-5xl" aria-live="off">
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

        <div className="flex flex-wrap gap-3 lg:pr-20">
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
