import { Minus, X, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { KodaAvatar } from './KodaAvatar';

interface KodaHeaderProps {
  onClose: () => void;
  onMinimize: () => void;
  onClear: () => void;
  lang: 'fr' | 'en';
}

export function KodaHeader({ onClose, onMinimize, onClear, lang }: KodaHeaderProps) {
  return (
    <div
      className="flex items-center justify-between px-5 py-4 select-none flex-shrink-0"
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.14)',
        background: 'rgba(15, 23, 42, 0.45)',
      }}
    >
      {/* Gauche : Avatar + Infos */}
      <div className="flex items-center gap-3">
        {/* Avatar gradient avec bordure */}
        <div
          className="relative flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #a855f7, #6366f1, #22d3ee)',
            padding: '1.5px',
            boxShadow: '0 0 20px rgba(168,85,247,0.3)',
          }}
        >
          <KodaAvatar className="h-full w-full" />
          {/* Point de statut en ligne */}
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-950" />
          </span>
        </div>

        {/* Nom & statut */}
        <div className="flex flex-col gap-0.5">
          <span className="display text-2xl text-white leading-none">
            KODA
          </span>
          <span className="text-[10px] text-emerald-400 font-medium leading-none">
            {lang === 'fr' ? '● Keyssel’s On-Demand Assistant · En ligne' : '● Keyssel’s On-Demand Assistant · Online'}
          </span>
        </div>
      </div>

      {/* Droite : Boutons de contrôle */}
      <div className="flex items-center gap-1.5">
        {/* Effacer */}
        <motion.button
          onClick={onClear}
          title={lang === 'fr' ? 'Effacer la conversation' : 'Clear conversation'}
          className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
          style={{
            color: 'rgba(255,255,255,0.65)',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
          whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,255,255,0.1)' }}
          whileTap={{ scale: 0.94 }}
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </motion.button>

        {/* Réduire */}
        <motion.button
          onClick={onMinimize}
          title={lang === 'fr' ? 'Réduire' : 'Minimize'}
          className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
          style={{
            color: 'rgba(255,255,255,0.65)',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
          whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,255,255,0.1)' }}
          whileTap={{ scale: 0.94 }}
        >
          <Minus className="w-3.5 h-3.5" />
        </motion.button>

        {/* Fermer */}
        <motion.button
          onClick={onClose}
          title={lang === 'fr' ? 'Fermer' : 'Close'}
          className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
          style={{
            color: 'rgba(255,255,255,0.65)',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
          whileHover={{
            scale: 1.08,
            backgroundColor: 'rgba(239,68,68,0.15)',
            borderColor: 'rgba(239,68,68,0.3)',
          }}
          whileTap={{ scale: 0.94 }}
        >
          <X className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </div>
  );
}
