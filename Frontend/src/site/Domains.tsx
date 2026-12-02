import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from './useT';
import DomainMotif from './DomainMotif';

// Staggered vertical offsets give the strip its irregular skyline.
const OFFSETS = [0, 56, 16, 80, 28];
const HEIGHTS = [470, 410, 510, 390, 450];

export default function Domains() {
  const { tData } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section className="relative px-5 py-24 sm:px-8 sm:py-36" aria-labelledby="titre-metiers">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="titre-metiers" className="display text-6xl text-bone sm:text-8xl lg:col-span-7">
            {tr('Cinq métiers,', 'Five crafts,')}
            <span className="block pl-[8vw] text-bone/45">{tr('un seul interlocuteur.', 'one person to talk to.')}</span>
          </h2>
          <p className="max-w-md self-end text-lg leading-relaxed text-bone/75 lg:col-span-4 lg:col-start-9">
            {tr(
              'Du logo à la mise en ligne, je couvre toute la chaîne. Vous n’avez pas à coordonner plusieurs prestataires.',
              'From logo to launch, I cover the whole chain. No need to coordinate several vendors.'
            )}
          </p>
        </div>

        {/* Desktop: expanding slanted slabs */}
        <div className="mt-16 hidden h-[580px] items-start gap-3 lg:flex" onMouseLeave={() => setActive((a) => a)}>
          {tData.DOMAINS_META.map((m, i) => {
            const isOn = active === i;
            const Icon = m.icon;
            const skills = tData.DOMAINS[m.id].skills.slice(0, 4);
            return (
              <motion.div
                key={m.id}
                layout={!reduce}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="relative overflow-hidden"
                style={{ flex: isOn ? 4.2 : 1, marginTop: OFFSETS[i], height: HEIGHTS[i] }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
              >
                <Link
                  to={`/expertises/${m.id}`}
                  className="shard hairline group absolute inset-0 flex flex-col justify-between p-6 [--cut:34px]"
                  aria-label={`${m.label} : ${m.tagline}`}
                >
                  <span
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(120% 80% at 0% 100%, ${m.chip}33, transparent 60%)`, opacity: isOn ? 1 : undefined }}
                  />
                  <DomainMotif id={m.id} color={m.chip} active={isOn} />
                  <Icon className="relative h-7 w-7" style={{ color: m.chip }} aria-hidden />
                  {isOn ? (
                    <motion.div
                      key="open"
                      className="relative"
                      initial={reduce ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.5 }}
                    >
                      <p className="display text-6xl text-bone">{m.label}</p>
                      <p className="mt-3 text-lg text-bone/75">{m.tagline}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {skills.map((s) => (
                          <li key={s.name} className="rounded-full px-3 py-1 text-sm text-bone/85 ring-1 ring-bone/20">
                            {s.name}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-6 inline-block text-sm font-semibold underline decoration-2 underline-offset-4" style={{ textDecorationColor: m.chip }}>
                        {tr('Découvrir cette expertise', 'Explore this expertise')}
                      </span>
                    </motion.div>
                  ) : (
                    <p className="display relative origin-bottom-left -rotate-90 translate-x-[1.1em] whitespace-nowrap text-4xl text-bone/80">
                      {m.short}
                    </p>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile and tablet: staggered list */}
        <ul className="mt-12 space-y-3 lg:hidden">
          {tData.DOMAINS_META.map((m, i) => {
            const Icon = m.icon;
            return (
              <li key={m.id} style={{ marginLeft: `${(i % 3) * 6}%` }}>
                <Link to={`/expertises/${m.id}`} className="shard hairline relative flex items-center gap-4 overflow-hidden p-5 [--cut:18px]">
                  <DomainMotif id={m.id} color={m.chip} />
                  <Icon className="relative h-6 w-6 shrink-0" style={{ color: m.chip }} aria-hidden />
                  <span className="relative">
                    <span className="display block text-3xl text-bone">{m.label}</span>
                    <span className="text-sm text-bone/65">{m.tagline}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
