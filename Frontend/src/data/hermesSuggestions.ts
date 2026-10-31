export interface QuickCard {
  id: string;
  label: string;
  emoji: string;
  action: {
    type: 'navigate_tab' | 'navigate_domain' | 'contact_form' | 'download_cv';
    payload?: string;
  };
}

export const INITIAL_SUGGESTIONS = {
  fr: [
    'Parle-moi de ses projets',
    'Pourquoi devriez-vous le recruter ?',
    'Quelles technologies maîtrise-t-il ?',
    'Quelle est sa certification Cloud ?',
  ],
  en: [
    'Tell me about his projects',
    'Why should you hire him?',
    'What technologies does he master?',
    'What is his Cloud certification?',
  ],
};

export const QUICK_CARDS = {
  fr: [
    {
      id: 'projects',
      label: 'Découvrir ses projets',
      emoji: '🚀',
      action: { type: 'navigate_tab', payload: 'profiles' },
    },
    {
      id: 'skills',
      label: 'Voir ses compétences',
      emoji: '💼',
      action: { type: 'navigate_tab', payload: 'about' },
    },
    {
      id: 'cv',
      label: 'Télécharger son CV',
      emoji: '📄',
      action: { type: 'download_cv' },
    },
    {
      id: 'timeline',
      label: 'Son parcours',
      emoji: '🎓',
      action: { type: 'navigate_tab', payload: 'about' },
    },
    {
      id: 'contact',
      label: 'Le contacter',
      emoji: '📞',
      action: { type: 'contact_form' },
    },
  ] as QuickCard[],
  en: [
    {
      id: 'projects',
      label: 'Discover projects',
      emoji: '🚀',
      action: { type: 'navigate_tab', payload: 'profiles' },
    },
    {
      id: 'skills',
      label: 'See skills',
      emoji: '💼',
      action: { type: 'navigate_tab', payload: 'about' },
    },
    {
      id: 'cv',
      label: 'Download CV',
      emoji: '📄',
      action: { type: 'download_cv' },
    },
    {
      id: 'timeline',
      label: 'His timeline',
      emoji: '🎓',
      action: { type: 'navigate_tab', payload: 'about' },
    },
    {
      id: 'contact',
      label: 'Contact him',
      emoji: '📞',
      action: { type: 'contact_form' },
    },
  ] as QuickCard[],
};
