import { motion } from 'framer-motion';
import { QUICK_CARDS, type QuickCard } from '@/data/hermesSuggestions';

// --- INLINE SUGGESTIONS (SMALL CHIPS UNDER RESPONSES) ---
interface HermesSuggestionsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
}

export function HermesSuggestions({ suggestions, onSelect }: HermesSuggestionsProps) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <motion.div
      className="flex flex-wrap gap-2 mt-2 px-4 mb-4 sm:px-10"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {suggestions.map((s, idx) => (
        <motion.button
          key={idx}
          onClick={() => onSelect(s)}
          className="px-3.5 py-1.5 rounded-full text-xs font-medium font-sans text-white/85 bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.10] hover:text-white hover:border-purple-500/30 shadow-sm cursor-pointer select-none transition-colors"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {s}
        </motion.button>
      ))}
    </motion.div>
  );
}

// --- QUICK START CARDS (5 LARGE CARDS ON CHAT INITIALIZATION) ---
interface HermesQuickCardsProps {
  lang: 'fr' | 'en';
  onCardClick: (action: QuickCard['action']) => void;
  onDownloadBrief: () => void;
}

export function HermesQuickCards({ lang, onCardClick, onDownloadBrief }: HermesQuickCardsProps) {
  const cards = QUICK_CARDS[lang] || QUICK_CARDS.fr;

  return (
    <div className="grid grid-cols-1 gap-3 mt-5 px-4 w-full mb-6 sm:px-10">
      {cards.map((card, index) => (
        <motion.button
          key={card.id}
          onClick={() => onCardClick(card.action)}
          className="w-full text-left font-sans select-none cursor-pointer focus:outline-none"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl hover:bg-white/[0.08] hover:border-purple-500/30 shadow-[0_4px_16px_rgba(0,0,0,0.15)] relative overflow-hidden group">
            {/* Hover light sheen */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            <span className="text-xl flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.06]">
              {card.emoji}
            </span>
            <span className="text-[13px] font-medium text-white group-hover:text-white transition-colors">
              {card.label}
            </span>
          </div>
        </motion.button>
      ))}
      <motion.button
        onClick={onDownloadBrief}
        className="w-full text-left font-sans select-none cursor-pointer focus:outline-none"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: cards.length * 0.08, ease: 'easeOut' }}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-violet-400/[0.08] border border-violet-300/[0.18] hover:bg-violet-400/[0.13] shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
          <span className="text-xl flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.06]">🧾</span>
          <span className="text-[13px] font-medium text-white">
            {lang === 'fr' ? 'Générer une fiche synthèse recruteur' : 'Generate a recruiter brief'}
          </span>
        </div>
      </motion.button>
    </div>
  );
}
