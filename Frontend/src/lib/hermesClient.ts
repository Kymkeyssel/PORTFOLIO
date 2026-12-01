import type { HermesAction } from '@/types/hermes';

export interface HermesHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface HermesStreamHandlers {
  onDelta: (text: string) => void;
  onDone: (reply: string, suggestions: string[], action: HermesAction | null) => void;
}

export class HermesApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'HermesApiError';
    this.status = status;
  }
}

export class HermesTimeoutError extends Error {
  constructor() {
    super('Le temps de réponse a été dépassé. Veuillez réessayer.');
    this.name = 'HermesTimeoutError';
  }
}

const REQUEST_TIMEOUT_MS = 60_000;
const MAX_ATTEMPTS = 2;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new HermesTimeoutError()), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Réinitialise l'historique de la conversation courante côté serveur (base de données).
 * Chaque ouverture du chat repart donc d'une page blanche.
 */
export async function resetHermesHistory(signal?: AbortSignal): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'http://localhost:54321';
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const headers: Record<string, string> = {};
  if (anonKey) {
    headers['apikey'] = anonKey;
    headers['Authorization'] = `Bearer ${anonKey}`;
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/hermes`, {
    method: 'DELETE',
    headers,
    signal,
  });
  if (!response.ok) {
    throw new HermesApiError(
      response.status,
      'Échec de la réinitialisation de l\u2019historique.'
    );
  }
}

/**
 * Envoie l'historique à la Edge Function HERMES et lit la réponse en streaming (SSE).
 * - Retry avec backoff sur erreurs réseau / 5xx / timeout.
 * - Lève l'AbortError si l'appelant abandonne (AbortController).
 */
export async function streamHermesReply(
  history: HermesHistoryMessage[],
  lang: 'fr' | 'en',
  handlers: HermesStreamHandlers,
  signal: AbortSignal
): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'http://localhost:54321';
  const url = `${supabaseUrl}/functions/v1/hermes`;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const attempt = async (): Promise<void> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (anonKey) {
      headers['apikey'] = anonKey;
      headers['Authorization'] = `Bearer ${anonKey}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ messages: history, lang }),
      signal,
    });

    if (!response.ok) {
      let message = `Erreur HTTP ${response.status}`;
      try {
        const data = await response.json();
        if (data && typeof data.error === 'string') message = data.error;
      } catch {
        // corps illisible, on garde le message générique
      }
      throw new HermesApiError(response.status, message);
    }

    if (!response.body) throw new Error('Réponse sans flux.');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let sep: number;
      while ((sep = buffer.indexOf('\n\n')) !== -1) {
        const frame = buffer.slice(0, sep);
        buffer = buffer.slice(sep + 2);

        const dataLine = frame
          .split('\n')
          .find((line) => line.startsWith('data:'));
        if (!dataLine) continue;

        const data = dataLine.slice(5).trim();
        if (!data) continue;

        let event: Record<string, unknown>;
        try {
          event = JSON.parse(data);
        } catch {
          continue;
        }

        if (event.type === 'delta' && typeof event.text === 'string') {
          handlers.onDelta(event.text);
        } else if (event.type === 'done') {
          handlers.onDone(
            typeof event.reply === 'string' ? event.reply : '',
            Array.isArray(event.suggestions)
              ? event.suggestions.filter((s): s is string => typeof s === 'string')
              : [],
            (event.action as HermesAction) ?? null
          );
          return;
        } else if (event.type === 'error') {
          throw new Error(typeof event.message === 'string' ? event.message : 'Erreur inconnue.');
        }
      }
    }

    throw new Error('Le flux s\u2019est terminé sans réponse.');
  };

  let lastError: unknown = null;
  for (let attemptNumber = 0; attemptNumber < MAX_ATTEMPTS; attemptNumber++) {
    try {
      await withTimeout(attempt(), REQUEST_TIMEOUT_MS);
      return;
    } catch (err) {
      lastError = err;
      // Ne jamais réessayer sur une annulation volontaire (AbortError).
      if (err instanceof DOMException && err.name === 'AbortError') throw err;
      // Erreurs définitives (client) : pas de retry.
      if (err instanceof HermesApiError) {
        if (err.status === 400 || err.status === 401 || err.status === 404 || err.status === 413) {
          throw err;
        }
      }
      if (attemptNumber < MAX_ATTEMPTS - 1) {
        await delay(800 * (attemptNumber + 1));
      }
    }
  }
  throw lastError ?? new Error('Échec inconnu.');
}
