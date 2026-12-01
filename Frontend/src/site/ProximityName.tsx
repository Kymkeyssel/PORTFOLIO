import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Props {
  text: string;
  className?: string;
  delay?: number;
  outline?: boolean;
}

/**
 * Giant name whose letters thicken and widen near the cursor
 * (Bricolage Grotesque variable axes wght + wdth).
 */
export default function ProximityName({ text, className = '', delay = 0, outline = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-l]'));
    let frame = 0;
    let mx = -9999;
    let my = -9999;
    const paint = () => {
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / 420);
        const e = k * k * (3 - 2 * k);
        el.style.fontVariationSettings = `'opsz' 96, 'wght' ${Math.round(500 + 300 * e)}, 'wdth' ${(75 + 25 * e).toFixed(1)}`;
      }
    };
    const onMove = (ev: PointerEvent) => {
      mx = ev.clientX;
      my = ev.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <span ref={ref} className={`display inline-flex ${className}`} aria-label={text} role="text">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.06em]" aria-hidden>
          <motion.span
            data-l
            className={`inline-block ${outline ? 'outline-text' : ''}`}
            style={{ fontVariationSettings: "'opsz' 96, 'wght' 500, 'wdth' 75", transition: 'font-variation-settings 0.25s ease-out' }}
            initial={reduce ? false : { y: '105%', rotate: 8 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ delay: delay + i * 0.045, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
