import { motion } from 'framer-motion';
import { KodaAvatar } from './KodaAvatar';

export function KodaTyping() {
  const dotVariants = {
    animate: {
      y: [0, -5, 0],
    },
  };

  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="flex w-full justify-start mb-4 select-none">
      <div className="flex gap-2.5 max-w-[85%] flex-row">
        {/* Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-400 p-[1px] flex items-center justify-center self-end mb-1 shadow-sm">
          <KodaAvatar className="h-full w-full" />
        </div>

        {/* Bubble de saisie */}
        <div className="bg-white/[0.04] border border-white/[0.06] px-4 py-3.5 rounded-2xl rounded-tl-sm backdrop-blur-md shadow-md flex items-center justify-center min-w-[60px] h-9">
          <motion.div
            className="flex gap-1 items-center justify-center"
            variants={containerVariants}
            animate="animate"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1.5 h-1.5 bg-white/50 rounded-full"
                variants={dotVariants}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
