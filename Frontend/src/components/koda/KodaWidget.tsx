import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useKoda } from '@/hooks/useKoda';
import { KodaLauncher } from './KodaLauncher';
import { KodaWindow } from './KodaWindow';
import type { TabId, DomainId } from '@/data/portfolio';
import type { KodaAction } from '@/types/koda';

interface KodaWidgetProps {
  onNavigateTab: (tabId: TabId) => void;
  onNavigateDomain: (domainId: DomainId) => void;
}

const POP = {
  initial: { opacity: 0, y: 14, scale: 0.55 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 420, damping: 22 } },
  exit: { opacity: 0, y: 8, scale: 0.7, transition: { duration: 0.22, ease: 'easeIn' as const } },
};

/** Bulle d'invitation : commence par « écrit… » (trois points), puis affiche le texte. */
function InviteBubble({ typing, children, onOpen, onClose, closeLabel }: {
  typing: boolean;
  children: ReactNode;
  onOpen: () => void;
  onClose?: () => void;
  closeLabel?: string;
}) {
  return (
    <motion.div
      layout
      style={{ transformOrigin: 'bottom right' }}
      {...POP}
      className="flex items-start gap-2 rounded-2xl rounded-br-md border border-violet-300/20 bg-slate-950/90 p-3 text-white shadow-2xl backdrop-blur-xl"
    >
      {typing ? (
        <span className="flex h-5 items-center gap-1 px-1" aria-hidden>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-violet-200"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </span>
      ) : (
        <>
          <button onClick={onOpen} className="text-left text-[13px] leading-relaxed hover:text-violet-200">
            {children}
          </button>
          {onClose && (
            <button onClick={onClose} className="-mr-1 -mt-1 rounded-full px-1 text-white/50 hover:text-white" aria-label={closeLabel}>
              ×
            </button>
          )}
        </>
      )}
    </motion.div>
  );
}

export function KodaWidget({ onNavigateTab, onNavigateDomain }: KodaWidgetProps) {
  const { lang } = useLanguage();
  // 0 = rien, 1 = « écrit… », 2 = bulle 1, 3 = bulle 1 + « écrit… », 4 = bulles 1 et 2
  const [inviteStep, setInviteStep] = useState(0);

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
  } = useKoda({
    lang,
    onNavigateTab,
    onNavigateDomain,
    onContactForm: handleContactForm,
    onDownloadCV: handleDownloadCV,
  });

  // Bulle d'invitation : apparaît 5 à 7 s après l'arrivée, reste ~8 s, disparaît,
  // puis revient jusqu'à 3 fois au total. S'arrête si le visiteur ferme la bulle ou ouvre le chat.
  const [inviteStopped, setInviteStopped] = useState(
    () => sessionStorage.getItem('koda:invite-shown') === 'true'
  );
  useEffect(() => {
    if (isOpen || inviteStopped) {
      setInviteStep(0);
      return;
    }
    const SHOWS = 3;
    const VISIBLE_MS = 10000;
    const GAP_MS = 20000;
    const timers: number[] = [];
    const at = (ms: number, step: number) => timers.push(window.setTimeout(() => setInviteStep(step), ms));
    let t = 5000 + Math.random() * 2000;
    for (let n = 0; n < SHOWS; n++) {
      at(t, 1);
      at(t + 800, 2);
      at(t + 2200, 3);
      at(t + 3000, 4);
      t += VISIBLE_MS;
      at(t, 0);
      t += GAP_MS;
    }
    timers.push(window.setTimeout(() => sessionStorage.setItem('koda:invite-shown', 'true'), t - GAP_MS));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [isOpen, inviteStopped]);

  const stopInvite = () => {
    sessionStorage.setItem('koda:invite-shown', 'true');
    setInviteStopped(true);
    setInviteStep(0);
  };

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
    devops: { fr: 'DevOps & Déploiement', en: 'DevOps & Deployment' },
    ai: { fr: 'IA & Automatisation', en: 'AI & Automation' },
  };

  const actionLabel = (action: KodaAction): string => {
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

  const handleQuickAction = (action: KodaAction) => {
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
    stopInvite();
    setIsOpen(true);
    // Historique réinitialisé à chaque ouverture (frontend + base de données).
    clearChat();
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <>
          <div className="fixed bottom-[108px] right-5 z-50 flex max-w-[min(260px,calc(100vw-40px))] flex-col items-end gap-2" role="status" aria-live="polite">
            <AnimatePresence>
              {inviteStep >= 1 && (
                <InviteBubble key="b1" typing={inviteStep === 1} onOpen={handleOpen} onClose={stopInvite} closeLabel={lang === 'fr' ? 'Fermer la suggestion' : 'Dismiss suggestion'}>
                  {lang === 'fr' ? 'Système en ligne. Je suis KODA, l’assistant IA de Keyssel. Je vous fais visiter ?' : 'Systems online. I’m KODA, Keyssel’s AI assistant. Shall I show you around?'}
                </InviteBubble>
              )}
              {inviteStep >= 3 && (
                <InviteBubble key="b2" typing={inviteStep === 3} onOpen={handleOpen}>
                  {lang === 'fr' ? 'Recruteur ou futur client ? Dites-le-moi, je vous prépare l’essentiel en 30 secondes.' : 'Recruiter or future client? Tell me, and I’ll have the essentials ready in 30 seconds.'}
                </InviteBubble>
              )}
            </AnimatePresence>
          </div>
          <KodaLauncher
            onClick={handleOpen}
            isOpen={isOpen}
            hasUnread={false}
          />
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <KodaWindow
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
