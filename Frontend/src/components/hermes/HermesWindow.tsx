import { motion } from 'framer-motion';
import { HermesHeader } from './HermesHeader';
import { HermesMessages } from './HermesMessages';
import { HermesInput } from './HermesInput';
import { HermesFooter } from './HermesFooter';
import type { Message, HermesAction } from '@/types/hermes';

interface HermesWindowProps {
  isOpen: boolean;
  messages: Message[];
  streamingContent: string;
  isTyping: boolean;
  error: string | null;
  retriableMessage: string | null;
  pendingAction: HermesAction | null;
  lang: 'fr' | 'en';
  onClose: () => void;
  onMinimize: () => void;
  onClear: () => void;
  onSend: (text: string) => void;
  onRetry: () => void;
  onQuickAction: (action: HermesAction) => void;
  onDownloadBrief: () => void;
  briefGenerationStep: 'preparing' | 'organizing' | 'finalizing' | null;
  onConfirmAction: () => void;
  onCancelAction: () => void;
}

export function HermesWindow({
  isOpen,
  messages,
  streamingContent,
  isTyping,
  error,
  retriableMessage,
  pendingAction,
  lang,
  onClose,
  onMinimize,
  onClear,
  onSend,
  onRetry,
  onQuickAction,
  onDownloadBrief,
  briefGenerationStep,
  onConfirmAction,
  onCancelAction,
}: HermesWindowProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: 30 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="fixed bottom-24 right-3 z-50 overflow-hidden rounded-3xl sm:right-6 sm:rounded-[32px]"
      role="dialog"
      aria-modal="false"
      aria-label={lang === 'fr' ? 'Assistante Kym' : 'Kym assistant'}
      style={{
        width: 'min(calc(100vw - 32px), 420px)',
        height: 'min(calc(100dvh - 128px), 660px)',
        display: 'flex',
        flexDirection: 'column',
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        boxShadow: '0 32px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      {/* Overlay Aurora décoratif — pointer-events-none pour ne pas bloquer les clics */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(168,85,247,0.10) 0%, transparent 50%, rgba(34,211,238,0.07) 100%)',
          zIndex: 0,
        }}
      />

      {/* Contenu principal — empilé en colonne, prend toute la hauteur */}
      <div className="relative flex flex-col w-full h-full" style={{ zIndex: 1 }}>
        {/* En-tête */}
        <HermesHeader
          onClose={onClose}
          onMinimize={onMinimize}
          onClear={onClear}
          lang={lang}
        />

        {/* Zone de messages */}
        <HermesMessages
          messages={messages}
          streamingContent={streamingContent}
          isTyping={isTyping}
          error={error}
          retriableMessage={retriableMessage}
          pendingAction={pendingAction}
          lang={lang}
          onSendMessage={onSend}
          onRetry={onRetry}
          onQuickAction={onQuickAction}
          onDownloadBrief={onDownloadBrief}
          briefGenerationStep={briefGenerationStep}
          onConfirmAction={onConfirmAction}
          onCancelAction={onCancelAction}
        />

        {/* Champ de saisie */}
        <HermesInput onSend={onSend} disabled={isTyping || briefGenerationStep !== null} lang={lang} />

        {/* Pied de page */}
        <HermesFooter lang={lang} />
      </div>
    </motion.div>
  );
}
