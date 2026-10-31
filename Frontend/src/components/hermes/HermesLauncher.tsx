import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface HermesLauncherProps {
  onClick: () => void;
  isOpen: boolean;
  hasUnread: boolean;
}

export function HermesLauncher({ onClick, isOpen, hasUnread }: HermesLauncherProps) {
  if (isOpen) return null;

  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-[72px] h-[72px] rounded-full z-50 flex items-center justify-center cursor-pointer shadow-glass select-none focus:outline-none focus:ring-2 focus:ring-purple-500/40"
      aria-label="Ouvrir l'assistante Kym"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      initial={{ scale: 0, rotate: -45, y: 50 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      exit={{ scale: 0, rotate: 45, y: 50 }}
      whileHover={{ scale: 1.08, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* Background glass effect with aurora gradient */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/70 via-indigo-600/60 to-cyan-500/70 backdrop-blur-xl border border-white/15 overflow-hidden" />
      
      {/* Moving internal reflection sheen */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: 'linear',
          repeatDelay: 1,
        }}
      />

      {/* Breathing glow halo */}
      <motion.div
        className="absolute inset-0 rounded-full bg-indigo-500/25 blur-lg pointer-events-none -z-10"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: 'easeInOut',
        }}
      />

      {/* Sparkles Icon */}
      <div className="relative z-10 text-white flex items-center justify-center">
        <Sparkles className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" />
      </div>

      {/* Notification badge */}
      {hasUnread && (
        <span className="absolute top-1 right-1 flex h-5 w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-rose-500 border border-white/20"></span>
        </span>
      )}
    </motion.button>
  );
}
