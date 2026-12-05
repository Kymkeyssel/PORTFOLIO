import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock3, RotateCcw } from 'lucide-react';
import type { Message, KodaAction } from '@/types/koda';
import { KodaMessage } from './KodaMessage';
import { KodaTyping } from './KodaTyping';
import { KodaSuggestions, KodaQuickCards } from './KodaSuggestions';
import { KodaActionConfirm } from './KodaActionConfirm';
import { KodaAvatar } from './KodaAvatar';

interface KodaMessagesProps {
  messages: Message[];
  streamingContent: string;
  isTyping: boolean;
  error: string | null;
  retriableMessage: string | null;
  pendingAction: KodaAction | null;
  lang: 'fr' | 'en';
  onSendMessage: (text: string) => void;
  onRetry: () => void;
  onQuickAction: (action: KodaAction) => void;
  onDownloadBrief: () => void;
  briefGenerationStep: 'preparing' | 'organizing' | 'finalizing' | null;
  onConfirmAction: () => void;
  onCancelAction: () => void;
}

function getErrorPresentation(error: string, lang: 'fr' | 'en') {
  const quotaError = /(quota|429|limite d['’]utilisation|resource_exhausted|too many requests)/i.test(error);
  const connectionError = /(failed to fetch|network error|networkerror|timeout|temps de réponse|connexion)/i.test(error);

  if (quotaError) {
    return lang === 'fr'
      ? {
          title: 'KODA est momentanément indisponible',
          message: 'La limite de réponses a été atteinte. Réessayez un peu plus tard.',
          Icon: Clock3,
        }
      : {
          title: 'KODA is temporarily unavailable',
          message: 'The response limit has been reached. Please try again later.',
          Icon: Clock3,
        };
  }

  if (connectionError) {
    return lang === 'fr'
      ? {
          title: 'La connexion a été interrompue',
          message: 'Vérifiez votre connexion Internet, puis réessayez.',
          Icon: AlertTriangle,
        }
      : {
          title: 'The connection was interrupted',
          message: 'Check your internet connection, then try again.',
          Icon: AlertTriangle,
        };
  }

  return lang === 'fr'
    ? {
        title: 'KODA n’a pas pu répondre',
        message: 'Un problème temporaire est survenu. Vous pouvez réessayer.',
        Icon: AlertTriangle,
      }
    : {
        title: 'KODA could not reply',
        message: 'A temporary issue occurred. You can try again.',
        Icon: AlertTriangle,
      };
}

export function KodaMessages({
  messages,
  streamingContent,
  isTyping,
  error,
  retriableMessage,
  pendingAction,
  lang,
  onSendMessage,
  onRetry,
  onQuickAction,
  onDownloadBrief,
  briefGenerationStep,
  onConfirmAction,
  onCancelAction,
}: KodaMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll au bas lors de nouveaux messages ou d'une mise à jour du streaming.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent, isTyping, briefGenerationStep]);

  const hasOnlyWelcome = messages.length === 1 && messages[0].id === 'welcome';
  const isStreaming = isTyping && streamingContent.length > 0;
  const errorPresentation = error ? getErrorPresentation(error, lang) : null;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 scrollbar-thin scrollbar-thumb-white/15 scrollbar-track-transparent">
      {hasOnlyWelcome && !briefGenerationStep ? (
        <div className="flex flex-col items-center text-center mt-4">
          {/* Avatar KODA géant d'accueil */}
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-400 p-[1px] flex items-center justify-center mb-4 shadow-[0_0_24px_rgba(168,85,247,0.2)]">
            <KodaAvatar className="h-full w-full" />
          </div>

          <h2 className="text-lg font-bold text-white tracking-tight font-sans">
            {lang === 'fr' ? 'Bonjour 👋' : 'Hello 👋'}
          </h2>

          <p className="text-[12.5px] text-white/60 mt-2 px-4 leading-relaxed font-sans max-w-sm sm:px-8">
            {lang === 'fr'
              ? 'Je suis KODA (Keyssel\'s On-Demand Assistant), l\'assistant IA de Keyssel Ymélé. Tous ses projets sont chargés dans ma mémoire : par lequel commençons-nous ?'
              : 'I am KODA (Keyssel\'s On-Demand Assistant), Keyssel Ymélé\'s AI assistant. All his projects are loaded in my memory: where shall we start?'}
          </p>

          {/* Les 5 Grandes Cartes Interactives */}
          <KodaQuickCards lang={lang} onCardClick={onQuickAction} onDownloadBrief={onDownloadBrief} />
        </div>
      ) : (
        // Liste des messages de la discussion
        <div className="flex flex-col min-h-full">
          {messages.map((msg, idx) => (
            <div key={msg.id || idx}>
              <KodaMessage message={msg} />

              {/* Suggestions sous la dernière réponse de KODA */}
              {messages[messages.length - 1].id === msg.id &&
                msg.role === 'assistant' &&
                msg.suggestions &&
                msg.suggestions.length > 0 &&
                !isTyping && (
                  <KodaSuggestions
                    suggestions={msg.suggestions}
                    onSelect={onSendMessage}
                  />
                )}

              {/* Confirmation d'action proposée par l'IA */}
              {messages[messages.length - 1].id === msg.id &&
                msg.role === 'assistant' &&
                pendingAction &&
                !isTyping && (
                  <KodaActionConfirm
                    action={pendingAction}
                    lang={lang}
                    onConfirm={onConfirmAction}
                    onCancel={onCancelAction}
                  />
                )}
            </div>
          ))}

          {/* Réponse en streaming (texte partiel) */}
          {isStreaming && (
            <KodaMessage
              message={{
                id: 'streaming',
                role: 'assistant',
                content: streamingContent + '▍',
                timestamp: new Date(),
              }}
            />
          )}

          {/* Indicateur de saisie (avant le premier mot du stream) */}
          {isTyping && !isStreaming && <KodaTyping />}
          {briefGenerationStep && (
            <motion.div
              key={briefGenerationStep}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mb-4 flex w-full justify-start"
              role="status"
              aria-live="polite"
            >
              <div className="ml-10 w-[min(85%,300px)] rounded-2xl rounded-tl-sm border border-violet-300/15 bg-white/[0.06] p-4 shadow-lg backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-violet-300/10 text-violet-200"
                  >
                    <span className="text-lg">🧾</span>
                  </motion.span>
                  <div>
                    <p className="text-[12px] font-semibold text-white/90">
                      {lang === 'fr' ? 'Création de la fiche en cours…' : 'Creating your brief…'}
                    </p>
                    <p className="mt-1 text-[10px] text-white/55">
                      {briefGenerationStep === 'preparing'
                        ? (lang === 'fr' ? 'Préparation du profil' : 'Preparing the profile')
                        : briefGenerationStep === 'organizing'
                          ? (lang === 'fr' ? 'Sélection des compétences et projets' : 'Selecting skills and projects')
                          : (lang === 'fr' ? 'Mise en forme du document' : 'Formatting the document')}
                    </p>
                  </div>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                    initial={{ width: '12%' }}
                    animate={{ width: briefGenerationStep === 'preparing' ? '35%' : briefGenerationStep === 'organizing' ? '68%' : '94%' }}
                    transition={{ duration: 0.45 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Bandeau d'erreur avec bouton Réessayer */}
      {errorPresentation && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="mt-4 mb-2 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-400/[0.10] via-violet-400/[0.08] to-slate-950/40 p-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-xl"
        >
          <span className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border border-amber-200/15 bg-amber-200/[0.08]">
            <errorPresentation.Icon className="h-4 w-4 text-amber-200" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-sans text-[12px] font-semibold leading-snug text-white/95">
              {errorPresentation.title}
            </p>
            <p className="mt-1 font-sans text-[11px] leading-relaxed text-white/65">
              {errorPresentation.message}
            </p>
            {retriableMessage && (
              <button
                onClick={onRetry}
                className="mt-2.5 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-3.5 py-1 text-[11px] font-semibold text-white/90 transition-colors hover:border-amber-200/25 hover:bg-amber-200/[0.12] cursor-pointer select-none"
              >
                <RotateCcw className="h-3 w-3" />
                {lang === 'fr' ? 'Réessayer' : 'Try again'}
              </button>
            )}
          </div>
        </motion.div>
      )}

      <div ref={bottomRef} className="h-2" />
    </div>
  );
}
