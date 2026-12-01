import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { ShowcaseProject } from '@/data/projects';
import ProjectPoster from './ProjectPoster';

interface Props {
  project: ShowcaseProject;
  flip?: boolean;
  compact?: boolean;
}

/** Desktop capture in a cut-corner frame, phone capture overlapping it; both drift at different speeds. */
export default function ProjectCollage({ project, flip = false, compact = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const amp = compact ? 0.5 : 1;
  const deskY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60 * amp, -60 * amp]);
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [160 * amp, -140 * amp]);
  const phoneRot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [flip ? -9 : 9, flip ? -2 : 2]);
  const imgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);

  return (
    <div ref={ref} className={`relative ${compact ? 'pb-10' : 'pb-16 sm:pb-24'}`}>
      <motion.div
        style={{ y: deskY }}
        className={`relative ${flip ? 'ml-auto' : ''} w-[92%]`}
        initial={reduce ? false : { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' }}
        animate={inView || reduce ? { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' } : undefined}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      >
        <div
          className={`relative overflow-hidden ${compact ? '[clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,28px_100%,0_calc(100%-28px))]' : '[clip-path:polygon(0_0,calc(100%-56px)_0,100%_56px,100%_100%,56px_100%,0_calc(100%-56px))]'}`}
          style={{ boxShadow: `0 40px 120px -40px ${project.accent}66` }}
        >
          <div className="flex h-8 items-center gap-1.5 bg-ink-900/90 px-4" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-bone/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/25" />
          </div>
          {project.shots ? (
          <motion.img
            src={project.shots.desktop}
            alt=""
            decoding="async"
            width={1440}
            height={900}
            style={{ scale: imgScale }}
            className="block aspect-[16/10] w-full origin-top object-cover object-top"
          />
          ) : (
            <ProjectPoster project={project} />
          )}
        </div>
      </motion.div>

      {project.shots && (
      <motion.div
        style={{ y: phoneY, rotate: phoneRot }}
        className={`absolute bottom-0 ${flip ? 'left-0' : 'right-0'} ${compact ? 'w-[26%] max-w-[150px]' : 'w-[30%] max-w-[230px]'}`}
      >
        <div className={`overflow-hidden bg-ink-900 ${compact ? 'rounded-[1.3rem] p-1.5' : 'rounded-[2rem] p-2'} shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-bone/15`}>
          <img
            src={project.shots.mobile}
            alt=""
            loading="lazy"
            decoding="async"
            width={390}
            height={844}
            className={`block aspect-[390/760] w-full object-cover object-top ${compact ? 'rounded-[1rem]' : 'rounded-[1.6rem]'}`}
          />
        </div>
      </motion.div>
      )}
    </div>
  );
}
