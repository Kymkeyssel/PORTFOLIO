import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from './useT';

/** Career timeline laid out as a descending staircase, newest first. */
export default function Journey() {
  const { tData } = useLanguage();
  const tr = useT();
  const reduce = useReducedMotion();

  return (
    <section className="relative px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="titre-parcours">
      <div className="mx-auto max-w-[1400px]">
        <h2 id="titre-parcours" className="display text-6xl text-bone sm:text-8xl">
          {tr('Parcours', 'Path')}
        </h2>
        <ol className="relative mt-14">
          {tData.TIMELINE.map((item, i) => (
            <motion.li
              key={item.year + item.title}
              className="relative grid gap-2 border-t border-bone/15 py-7 sm:grid-cols-[14rem_1fr] sm:gap-6"
              style={{ marginLeft: `min(${i * 5}vw, ${i * 72}px)` }}
              initial={reduce ? false : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="display-wide text-2xl text-lilac sm:text-3xl">{item.year}</span>
              <div>
                <p className="display-wide text-2xl text-bone sm:text-3xl">{item.title}</p>
                <p className="mt-1 text-bone/60">{item.org}</p>
                <p className="mt-2 max-w-xl text-bone/80">{item.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
