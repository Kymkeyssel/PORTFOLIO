import { motion, useReducedMotion } from 'framer-motion';
import { useT } from './useT';

// Angular frames in the same family as the site's cut-corner "shards".
// Every keyframe keeps 6 points so the clip-path can interpolate; small, uneven shifts
// and different durations per layer make the motion feel irregular.
const FRAME = [
  'polygon(0% 0%, 84% 0%, 100% 13%, 100% 100%, 15% 100%, 0% 88%)',
  'polygon(3% 2%, 80% 0%, 100% 9%, 97% 100%, 19% 98%, 0% 84%)',
  'polygon(0% 4%, 87% 2%, 98% 16%, 100% 96%, 12% 100%, 2% 90%)',
  'polygon(2% 0%, 82% 3%, 100% 11%, 99% 98%, 17% 100%, 0% 86%)',
  'polygon(0% 0%, 84% 0%, 100% 13%, 100% 100%, 15% 100%, 0% 88%)',
];
const SLAB = [
  'polygon(10% 0%, 100% 6%, 92% 100%, 0% 94%, 0% 30%, 4% 8%)',
  'polygon(14% 3%, 100% 0%, 95% 96%, 3% 100%, 0% 36%, 6% 12%)',
  'polygon(8% 0%, 97% 9%, 89% 100%, 0% 90%, 2% 26%, 3% 5%)',
  'polygon(10% 0%, 100% 6%, 92% 100%, 0% 94%, 0% 30%, 4% 8%)',
];

export default function HeroPortrait({ location, compact = false }: { location: string; compact?: boolean }) {
  const reduce = useReducedMotion();
  const tr = useT();
  const loop = (duration: number) => ({ duration, repeat: Infinity, ease: 'easeInOut' as const });

  return (
    <motion.figure
      className="relative aspect-[4/5] w-full"
      animate={reduce ? undefined : { y: [0, -12, 5, -6, 0], rotate: [-1.5, 1, -0.5, 1.5, -1.5] }}
      transition={loop(14)}
    >
      {/* Tilted accent slab behind, offset and out of phase */}
      <motion.div
        className="absolute -right-5 -top-5 bottom-8 left-8 opacity-80"
        style={{ background: 'linear-gradient(135deg, #B8A9FF 0%, #FF8FB8 55%, #A7F0FF 100%)', clipPath: SLAB[0] }}
        animate={reduce ? undefined : { clipPath: SLAB, rotate: [3, 6, 2, 3] }}
        transition={loop(10)}
        aria-hidden
      />
      {/* Photo inside the morphing cut-corner frame */}
      <motion.div
        className="absolute inset-0"
        style={{ clipPath: FRAME[0], background: 'radial-gradient(120% 90% at 30% 10%, #3B2D7A 0%, #1A1238 60%, #0D0B22 100%)' }}
        animate={reduce ? undefined : { clipPath: FRAME }}
        transition={loop(8)}
      >
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: 'repeating-linear-gradient(-28deg, #F3F0FF 0 1px, transparent 1px 18px)' }}
          aria-hidden
        />
        <img
          src="/keyssel-cut.webp"
          alt={tr('Portrait de Keyssel Ymele', 'Portrait of Keyssel Ymele')}
          width={455}
          height={801}
          className="absolute -bottom-[4%] left-1/2 h-[98%] w-auto max-w-none -translate-x-[46%] object-contain"
        />
      </motion.div>
      {/* Corner ticks echoing the cut corners */}
      <span className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-lilac/70" aria-hidden />
      <span className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-rose/70" aria-hidden />

      {!compact && (
      <figcaption className="absolute -bottom-5 -left-6 flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-sm text-bone/90 ring-1 ring-bone/20 backdrop-blur">
        <span className="h-2 w-2 animate-pulseDot rounded-full bg-[#5BD68A]" aria-hidden />
        {tr('Disponible', 'Available')} · {location}
      </figcaption>
      )}
    </motion.figure>
  );
}
