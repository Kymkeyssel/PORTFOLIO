import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useHermes } from '@/hooks/useHermes';
import { HermesLauncher } from './HermesLauncher';
import { HermesWindow } from './HermesWindow';
import type { TabId, DomainId } from '@/data/portfolio';
import type { HermesAction } from '@/types/hermes';

interface HermesWidgetProps {
  onNavigateTab: (tabId: TabId) => void;
  onNavigateDomain: (domainId: DomainId) => void;
}

export function HermesWidget({ onNavigateTab, onNavigateDomain }: HermesWidgetProps) {
  const { lang } = useLanguage();
  const [showInvite, setShowInvite] = useState(false);

  const handleContactForm = () => {
    onNavigateTab('contact');
    setTimeout(() => {
      const contactForm =
        document.getElementById('contact-form') || document.querySelector('form');
      if (contactForm) {
        contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  const handleDownloadCV = () => {
    window.open('/YMELE-KITIO-Keyssel-CV.pdf', '_blank');
  };

  const {
    isOpen,
    setIsOpen,
    messages,
    streamingContent,
    isTyping,
    error,
    retriableMessage,
    pendingAction,
    briefGenerationStep,
    sendMessage,
    generateBrief,
    retry,
    clearChat,
    executeAction,
    confirmAction,
    cancelAction,
  } = useHermes({
    lang,
    onNavigateTab,
    onNavigateDomain,
    onContactForm: handleContactForm,
    onDownloadCV: handleDownloadCV,
  });

  useEffect(() => {
    if (isOpen || sessionStorage.getItem('hermes:invite-shown')) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('hermes:invite-shown', 'true');
      setShowInvite(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const TAB_NAMES: Record<TabId, { fr: string; en: string }> = {
    home: { fr: 'Accueil', en: 'Home' },
    about: { fr: 'À propos', en: 'About' },
    profiles: { fr: 'Profils', en: 'Profiles' },
    contact: { fr: 'Contact', en: 'Contact' },
  };

  const DOMAIN_NAMES: Record<DomainId, { fr: string; en: string }> = {
    dev: { fr: 'Développement Web', en: 'Web Development' },
    design: { fr: 'Design Graphique', en: 'Graphic Design' },
    uiux: { fr: 'UI/UX Design', en: 'UI/UX Design' },
    maintenance: { fr: 'Maintenance IT', en: 'IT Maintenance' },
    cloud: { fr: 'Cloud', en: 'Cloud' },
    ai: { fr: 'IA & Automatisation', en: 'AI & Automation' },
  };

  const actionLabel = (action: HermesAction): string => {
    if (action.type === 'navigate_tab') {
      const tab = action.payload as TabId | undefined;
      return tab ? TAB_NAMES[tab]?.[lang] ?? action.payload : '';
    }
    if (action.type === 'navigate_domain') {
      const domain = action.payload as DomainId | undefined;
      return domain ? DOMAIN_NAMES[domain]?.[lang] ?? action.payload : '';
    }
    return '';
  };

  const handleQuickAction = (action: HermesAction) => {
    // Exécuter immédiatement l'action de navigation sur le portfolio.
    executeAction(action);

    // Envoyer aussi la question correspondante dans le chat pour que l'IA réponde.
    if (action.type === 'navigate_tab') {
      const label = actionLabel(action);
      const text =
        lang === 'fr'
          ? `Aller à la section ${label}`
          : `Go to the ${label} section`;
      sendMessage(text);
    } else if (action.type === 'navigate_domain') {
      const label = actionLabel(action);
      const text =
        lang === 'fr'
          ? `Parle-moi de tes compétences en ${label}`
          : `Tell me about your skills in ${label}`;
      sendMessage(text);
    } else if (action.type === 'contact_form') {
      sendMessage(lang === 'fr' ? 'Comment te contacter ?' : 'How can I contact you?');
    } else if (action.type === 'download_cv') {
      sendMessage(
        lang === 'fr' ? 'Où puis-je télécharger ton CV ?' : 'Where can I download your CV?'
      );
    }
  };

  const handleOpen = () => {
    setShowInvite(false);
    setIsOpen(true);
    // Historique réinitialisé à chaque ouverture (frontend + base de données).
    clearChat();
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <>
          {showInvite && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="fixed bottom-[108px] right-5 z-50 flex max-w-[min(300px,calc(100vw-40px))] items-start gap-3 rounded-2xl border border-violet-300/20 bg-slate-950/90 p-4 text-white shadow-2xl backdrop-blur-xl"
              role="status"
            >
              <button onClick={handleOpen} className="text-left text-sm leading-relaxed hover:text-violet-200">
                {lang === 'fr'
                  ? 'Bonjour ! Je suis Kym. Voulez-vous un résumé de ses compétences Cloud ou Dev ?'
                  : 'Hi! I’m Kym. Would you like a summary of Keyssel’s Cloud or Web Development skills?'}
              </button>
              <button
                onClick={() => setShowInvite(false)}
                className="-mr-1 -mt-1 rounded-full px-1 text-white/50 hover:text-white"
                aria-label={lang === 'fr' ? 'Fermer la suggestion' : 'Dismiss suggestion'}
              >×</button>
            </motion.div>
          )}
          <HermesLauncher
            onClick={handleOpen}
            isOpen={isOpen}
            hasUnread={false}
          />
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <HermesWindow
            isOpen={isOpen}
            messages={messages}
            streamingContent={streamingContent}
            isTyping={isTyping}
            error={error}
            retriableMessage={retriableMessage}
            pendingAction={pendingAction}
            lang={lang}
            onClose={() => setIsOpen(false)}
            onMinimize={() => setIsOpen(false)}
            onClear={clearChat}
            onSend={sendMessage}
            onRetry={retry}
            onQuickAction={handleQuickAction}
            onDownloadBrief={() => void generateBrief()}
            briefGenerationStep={briefGenerationStep}
            onConfirmAction={confirmAction}
            onCancelAction={cancelAction}
          />
        )}
      </AnimatePresence>
    </>
  );
}
