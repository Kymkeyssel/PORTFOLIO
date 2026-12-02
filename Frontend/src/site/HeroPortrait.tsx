import { motion, useReducedMotion } from 'framer-motion';
import { useT } from './useT';

// Organic shapes the frame morphs between. Different durations on each layer keep the motion irregular.
const BLOB_A = [
  '42% 58% 63% 37% / 41% 44% 56% 59%',
  '63% 37% 41% 59% / 58% 36% 64% 42%',
  '36% 64% 52% 48% / 62% 57% 43% 38%',
  '55% 45% 34% 66% / 39% 63% 37% 61%',
  '42% 58% 63% 37% / 41% 44% 56% 59%',
];
const BLOB_B = [
  '58% 42% 38% 62% / 52% 38% 62% 48%',
  '40% 60% 66% 34% / 37% 61% 39% 63%',
  '67% 33% 47% 53% / 60% 44% 56% 40%',
  '58% 42% 38% 62% / 52% 38% 62% 48%',
];

export default function HeroPortrait({ location }: { location: string }) {
  const reduce = useReducedMotion();
  const tr = useT();
  const loop = (duration: number) => ({ duration, repeat: Infinity, ease: 'easeInOut' as const });

  return (
    <motion.figure
      className="relative aspect-[4/5] w-full"
      animate={reduce ? undefined : { y: [0, -16, 6, -8, 0], rotate: [-2, 2.5, -1, 1.5, -2] }}
      transition={loop(13)}
    >
      {/* Glow blob behind */}
      <motion.div
        className="absolute -inset-6 opacity-70 blur-2xl"
        style={{ background: 'conic-gradient(from 120deg, #B8A9FF, #FF8FB8, #A7F0FF, #B8A9FF)' }}
        animate={reduce ? undefined : { borderRadius: BLOB_B, rotate: [0, 40, -20, 0] }}
        transition={loop(17)}
        aria-hidden
      />
      {/* Outline that drifts out of phase with the photo */}
      <motion.div
        className="absolute -inset-3 border border-bone/40"
        animate={reduce ? undefined : { borderRadius: BLOB_B, rotate: [0, -12, 8, 0] }}
        transition={loop(11)}
        aria-hidden
      />
      {/* Photo inside the morphing frame */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ background: 'radial-gradient(120% 90% at 30% 10%, #B8A9FF 0%, #6B4FD8 45%, #1A1238 100%)', borderRadius: BLOB_A[0] }}
        animate={reduce ? undefined : { borderRadius: BLOB_A }}
        transition={loop(9)}
      >
        <img
          src="/keyssel-cut.webp"
          alt={tr('Portrait de Keyssel Ymele', 'Portrait of Keyssel Ymele')}
          width={459}
          height={803}
          className="absolute -bottom-[4%] left-1/2 h-[98%] w-auto max-w-none -translate-x-[46%] object-contain"
        />
      </motion.div>

      <figcaption className="absolute -bottom-5 -left-6 flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-sm text-bone/90 ring-1 ring-bone/20 backdrop-blur">
        <span className="h-2 w-2 animate-pulseDot rounded-full bg-[#5BD68A]" aria-hidden />
        {tr('Disponible', 'Available')} · {location}
      </figcaption>
    </motion.figure>
  );
}
