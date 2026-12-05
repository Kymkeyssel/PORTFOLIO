import { useCallback, useEffect, useRef, useState } from 'react';
import type { Message, KodaAction } from '@/types/koda';
import type { TabId, DomainId } from '@/data/portfolio';
import {
  streamKodaReply,
  resetKodaHistory,
  type KodaHistoryMessage,
} from '@/lib/kodaClient';
import { createRecruiterBriefPdf } from '@/lib/recruiterBrief';

const STORAGE_KEY = 'koda:messages:v1';
const HISTORY_LIMIT = 20;

interface UseKodaProps {
  lang: 'fr' | 'en';
  onNavigateTab?: (tabId: TabId) => void;
  onNavigateDomain?: (domainId: DomainId) => void;
  onContactForm?: () => void;
  onDownloadCV?: () => void;
}

const createWelcomeMessage = (lang: 'fr' | 'en'): Message => ({
  id: 'welcome',
  role: 'assistant',
  content:
    lang === 'fr'
      ? 'Bonjour 👋\n\nJe suis KODA (Keyssel\'s On-Demand Assistant), l\'assistant IA de Keyssel Ymélé. Tous ses projets sont chargés dans ma mémoire : par lequel commençons-nous ?'
      : 'Hello 👋\n\nI am KODA (Keyssel\'s On-Demand Assistant), Keyssel Ymélé\'s AI assistant. All his projects are loaded in my memory: where shall we start?',
  timestamp: new Date(),
});

function loadMessages(lang: 'fr' | 'en'): Message[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createWelcomeMessage(lang)];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [createWelcomeMessage(lang)];
    }

    const messages = (parsed as unknown[])
      .filter(
        (m): m is Record<string, unknown> =>
          !!m &&
          typeof m === 'object' &&
          typeof (m as Record<string, unknown>).id === 'string' &&
          ((m as Record<string, unknown>).role === 'user' ||
            (m as Record<string, unknown>).role === 'assistant') &&
          typeof (m as Record<string, unknown>).content === 'string'
      )
      .map((m) => {
        const stored = m as unknown as Message & { timestamp?: string };
        return {
          ...stored,
          timestamp: new Date(stored.timestamp ?? Date.now()),
        } as Message;
      });

    return messages.length > 0 ? messages : [createWelcomeMessage(lang)];
  } catch {
    return [createWelcomeMessage(lang)];
  }
}

export function useKoda({
  lang,
  onNavigateTab,
  onNavigateDomain,
  onContactForm,
  onDownloadCV,
}: UseKodaProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => loadMessages(lang));
  const [streamingContent, setStreamingContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retriableMessage, setRetriableMessage] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<KodaAction | null>(null);
  const [briefGenerationStep, setBriefGenerationStep] = useState<'preparing' | 'organizing' | 'finalizing' | null>(null);

  // Références toujours à jour (corrige la race condition sur l'historique).
  const messagesRef = useRef<Message[]>(messages);
  const langRef = useRef<'fr' | 'en'>(lang);
  const busyRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const briefGenerationRef = useRef(0);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  // Persistance de la conversation (localStorage).
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          messages.map((m) => ({ ...m, timestamp: m.timestamp.toISOString() }))
        )
      );
    } catch {
      // mode privé / quota plein : on ignore silencieusement
    }
  }, [messages]);

  // Message de bienvenue qui suit la langue (si la conversation est vierge).
  useEffect(() => {
    setMessages((prev) => {
      const onlyWelcome = prev.length === 1 && prev[0].id === 'welcome';
      return onlyWelcome ? [createWelcomeMessage(lang)] : prev;
    });
  }, [lang]);

  // Abandon de la requête en cours au démontage du composant.
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const executeAction = useCallback(
    (action: KodaAction) => {
      switch (action.type) {
        case 'navigate_tab':
          if (action.payload) onNavigateTab?.(action.payload as TabId);
          break;
        case 'navigate_domain':
          if (action.payload) onNavigateDomain?.(action.payload as DomainId);
          break;
        case 'contact_form':
          onContactForm?.();
          break;
        case 'download_cv':
          onDownloadCV?.();
          break;
        default:
          break;
      }
    },
    [onNavigateTab, onNavigateDomain, onContactForm, onDownloadCV]
  );

  const buildHistory = useCallback(
    (source: Message[]): KodaHistoryMessage[] =>
      source
        .filter((m) => m.id !== 'welcome')
        .slice(-HISTORY_LIMIT)
        .map((m) => ({
          role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
          content: m.content,
        })),
    []
  );

  const performRequest = useCallback(
    async (historyOverride?: KodaHistoryMessage[]) => {
      busyRef.current = true;
      setIsTyping(true);
      setError(null);
      setStreamingContent('');
      setPendingAction(null);

      const controller = new AbortController();
      abortRef.current = controller;

      // Historique envoyé à l'IA. Le paramètre est prioritaire : il permet de
      // passer le tout dernier message SANS attendre le rendu React (voir sendMessage).
      const history = historyOverride ?? buildHistory(messagesRef.current);

      try {
        await streamKodaReply(
          history,
          langRef.current,
          {
            onDelta: (text) => setStreamingContent(text),
            onDone: (reply, suggestions, action) => {
              const assistantMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: reply,
                timestamp: new Date(),
                suggestions,
                action: action ?? undefined,
              };
              setMessages((prev) => {
                const next = [...prev, assistantMessage];
                messagesRef.current = next;
                return next;
              });
              setStreamingContent('');
              if (action) setPendingAction(action);
            },
          },
          controller.signal
        );
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Une erreur est survenue.';
        setError(message);
        // Réessayable seulement si ce n'est pas une annulation volontaire.
        if (!(err instanceof DOMException && err.name === 'AbortError')) {
          const lastUser = [...messagesRef.current]
            .reverse()
            .find((m) => m.role === 'user');
          setRetriableMessage(lastUser?.content ?? null);
        }
      } finally {
        busyRef.current = false;
        setIsTyping(false);
        abortRef.current = null;
      }
    },
    [buildHistory]
  );

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || busyRef.current) return;

      setError(null);
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content: trimmed,
        timestamp: new Date(),
      };

      // IMPORTANT : setMessages exécute son updater de façon ASYNCHRONE (pendant le
      // rendu). L'ancien code mettait à jour messagesRef dans cet updater puis appelait
      // performRequest immédiatement : le ref était encore périmé, le dernier message
      // n'était PAS envoyé à l'IA → réponses génériques / hors sujet.
      // Ici on met à jour le ref de façon synchrone et on pré-calcule l'historique.
      const nextMessages = [...messagesRef.current, userMessage];
      messagesRef.current = nextMessages;
      const history = buildHistory(nextMessages);

      setMessages(nextMessages);
      void performRequest(history);
    },
    [performRequest, buildHistory]
  );

  const generateBrief = useCallback(async () => {
    if (busyRef.current || briefGenerationStep) return;

    busyRef.current = true;
    const operationId = ++briefGenerationRef.current;
    const generationLang = langRef.current;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: generationLang === 'fr'
        ? 'Générer une fiche synthèse recruteur'
        : 'Generate a recruiter brief',
      timestamp: new Date(),
    };
    const nextMessages = [...messagesRef.current, userMessage];
    messagesRef.current = nextMessages;
    setMessages(nextMessages);

    const wait = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));
    try {
      setBriefGenerationStep('preparing');
      await wait(650);
      if (briefGenerationRef.current !== operationId) return;
      setBriefGenerationStep('organizing');
      await wait(650);
      if (briefGenerationRef.current !== operationId) return;
      setBriefGenerationStep('finalizing');
      await wait(450);
      if (briefGenerationRef.current !== operationId) return;

      const attachment = {
        filename: generationLang === 'fr' ? 'fiche-synthese-recruteur.pdf' : 'recruiter-brief.pdf',
        mimeType: 'application/pdf',
        content: await createRecruiterBriefPdf(generationLang),
        encoding: 'base64' as const,
      };
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: generationLang === 'fr'
          ? 'Votre fiche de synthèse recruteur est prête. Vous pouvez la télécharger ci-dessous.'
          : 'Your recruiter brief is ready. You can download it below.',
        timestamp: new Date(),
        attachment,
      };
      const completedMessages = [...messagesRef.current, assistantMessage];
      messagesRef.current = completedMessages;
      setMessages(completedMessages);
    } catch {
      if (briefGenerationRef.current === operationId) {
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: generationLang === 'fr'
            ? 'La fiche n’a pas pu être créée. Veuillez réessayer.'
            : 'The brief could not be created. Please try again.',
          timestamp: new Date(),
        };
        const failedMessages = [...messagesRef.current, assistantMessage];
        messagesRef.current = failedMessages;
        setMessages(failedMessages);
      }
    } finally {
      if (briefGenerationRef.current === operationId) {
        setBriefGenerationStep(null);
        busyRef.current = false;
      }
    }
  }, [briefGenerationStep]);

  const retry = useCallback(() => {
    if (!retriableMessage || busyRef.current) return;
    setError(null);
    void performRequest();
  }, [retriableMessage, performRequest]);

  const clearChat = useCallback(() => {
    briefGenerationRef.current += 1;
    setBriefGenerationStep(null);
    abortRef.current?.abort();
    busyRef.current = false;
    const welcome = createWelcomeMessage(langRef.current);
    messagesRef.current = [welcome];
    setMessages([welcome]);
    setStreamingContent('');
    setIsTyping(false);
    setError(null);
    setRetriableMessage(null);
    setPendingAction(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    // Réinitialise aussi l'historique en base (non bloquant, jamais bloquant pour l'UI).
    resetKodaHistory().catch(() => {});
  }, []);

  const confirmAction = useCallback(() => {
    if (pendingAction) executeAction(pendingAction);
    setPendingAction(null);
  }, [pendingAction, executeAction]);

  const cancelAction = useCallback(() => {
    setPendingAction(null);
  }, []);

  return {
    isOpen,
    setIsOpen,
    messages,
    streamingContent,
    isTyping,
    error,
    retriableMessage,
    pendingAction,
    briefGenerationStep,
    generateBrief,
    sendMessage,
    retry,
    clearChat,
    executeAction,
    confirmAction,
    cancelAction,
  };
}

export type UseKodaReturn = ReturnType<typeof useKoda>;
