import { motion } from 'framer-motion';
import { MousePointerClick } from 'lucide-react';
import type { HermesAction } from '@/types/hermes';

interface HermesActionConfirmProps {
  action: HermesAction;
  lang: 'fr' | 'en';
  onConfirm: () => void;
  onCancel: () => void;
}

const TAB_LABELS: Record<string, { fr: string; en: string }> = {
  home: { fr: 'Accueil', en: 'Home' },
  about: { fr: 'À propos', en: 'About' },
  profiles: { fr: 'Profils', en: 'Profiles' },
  contact: { fr: 'Contact', en: 'Contact' },
};

const DOMAIN_LABELS: Record<string, { fr: string; en: string }> = {
  dev: { fr: 'Développement Web', en: 'Web Development' },
  design: { fr: 'Design Graphique', en: 'Graphic Design' },
  uiux: { fr: 'UI/UX Design', en: 'UI/UX Design' },
  maintenance: { fr: 'Maintenance IT', en: 'IT Maintenance' },
  cloud: { fr: 'Cloud', en: 'Cloud' },
  ai: { fr: 'IA & Automatisation', en: 'AI & Automation' },
};

function describeAction(action: HermesAction, lang: 'fr' | 'en'): string {
  switch (action.type) {
    case 'navigate_tab': {
      const label = TAB_LABELS[action.payload ?? '']?.[lang] ?? action.payload;
      return lang === 'fr'
        ? `Accéder à la section « ${label} »`
        : `Go to the "${label}" section`;
    }
    case 'navigate_domain': {
      const label = DOMAIN_LABELS[action.payload ?? '']?.[lang] ?? action.payload;
      return lang === 'fr'
        ? `Accéder au domaine « ${label} »`
        : `Go to the "${label}" domain`;
    }
    case 'contact_form':
      return lang === 'fr'
        ? 'Ouvrir le formulaire de contact'
        : 'Open the contact form';
    case 'download_cv':
      return lang === 'fr'
        ? 'Télécharger le CV de Keyssel'
        : 'Download Keyssel\'s CV';
    default:
      return action.type;
  }
}

export function HermesActionConfirm({
  action,
  lang,
  onConfirm,
  onCancel,
}: HermesActionConfirmProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="ml-10 mr-2 mb-4 rounded-2xl border border-purple-500/25 bg-purple-500/10 backdrop-blur-xl px-4 py-3"
    >
      <div className="flex items-center gap-2 mb-2">
        <MousePointerClick className="w-4 h-4 text-purple-300 flex-shrink-0" />
        <p className="text-[12px] text-purple-100/90 font-sans">
          {lang === 'fr'
            ? `${describeAction(action, lang)} ?`
            : `${describeAction(action, lang)}?`}
        </p>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <button
          onClick={onConfirm}
          className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-[11.5px] font-medium hover:brightness-110 transition-all cursor-pointer select-none"
        >
          {lang === 'fr' ? 'Oui' : 'Yes'}
        </button>
        <button
          onClick={onCancel}
          className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-white/80 text-[11.5px] font-medium hover:bg-white/[0.1] transition-colors cursor-pointer select-none"
        >
          {lang === 'fr' ? 'Non' : 'No'}
        </button>
      </div>
    </motion.div>
  );
}
