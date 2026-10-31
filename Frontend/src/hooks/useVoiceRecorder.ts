import { useCallback, useEffect, useRef, useState } from 'react';

interface UseVoiceRecorderOptions {
  lang: 'fr' | 'en';
  onTranscript: (text: string) => void;
  onError?: (message: string) => void;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: unknown) => void) | null;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: { transcript: string };
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: SpeechRecognitionResultLike[];
}

interface SRConstructor {
  new (): SpeechRecognitionLike;
}

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SRConstructor;
  webkitSpeechRecognition?: SRConstructor;
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
}

/**
 * Enregistrement vocal "WhatsApp-like" :
 * - micro actif avec visualisation du spectre (AnalyserNode)
 * - transcription vocale en direct (Web Speech API) -> texte
 * - au relâchement, le texte est envoyé comme message
 */
export function useVoiceRecorder({ lang, onTranscript, onError }: UseVoiceRecorderOptions) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [supported, setSupported] = useState(true);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const finalTranscriptRef = useRef('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pendingStopRef = useRef(false);

  const cleanup = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAnalyser(null);
    setIsRecording(false);
    setTranscript('');
    setElapsed(0);
  }, []);

  const stop = useCallback(
    (send: boolean) => {
      const rec = recognitionRef.current;
      // Le relâchement peut survenir avant la fin de l'initialisation du micro.
      if (!rec) {
        pendingStopRef.current = true;
        return;
      }
      rec.abort();
      const finalText = finalTranscriptRef.current.trim();
      cleanup();
      if (send && finalText) {
        onTranscript(finalText);
      }
      finalTranscriptRef.current = '';
    },
    [cleanup, onTranscript]
  );

  const start = useCallback(async () => {
    const win = window as WindowWithSpeech;
    const SR: SRConstructor | undefined =
      win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      onError?.('La reconnaissance vocale n\u2019est pas supportée par ce navigateur. Utilisez Chrome ou Edge.');
      return;
    }

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      onError?.('Micro indisponible ou accès refusé.');
      return;
    }
    streamRef.current = stream;

    const AudioCtx = win.AudioContext ?? win.webkitAudioContext;
    if (!AudioCtx) {
      onError?.('AudioContext indisponible sur ce navigateur.');
      return;
    }
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    const source = ctx.createMediaStreamSource(stream);
    const analyserNode = ctx.createAnalyser();
    analyserNode.fftSize = 256;
    analyserNode.smoothingTimeConstant = 0.75;
    source.connect(analyserNode);
    setAnalyser(analyserNode);

    const recognition = new SR();
    recognition.lang = lang === 'fr' ? 'fr-FR' : 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognitionRef.current = recognition;
    finalTranscriptRef.current = '';

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscriptRef.current += result[0].transcript + ' ';
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript(finalTranscriptRef.current + interim);
    };

    recognition.onerror = () => {
      onError?.('Erreur vocale. Autorisez l\u2019accès au micro puis réessayez.');
      cleanup();
    };

    recognition.start();

    const startedAt = Date.now();
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    setIsRecording(true);

    // Coup "trop rapide" : l'utilisateur a déjà relâché le bouton.
    if (pendingStopRef.current) {
      pendingStopRef.current = false;
      stop(false);
    }
  }, [lang, onError, cleanup, stop]);

  useEffect(() => cleanup, [cleanup]);

  return {
    isRecording,
    transcript,
    elapsed,
    analyser,
    supported,
    start,
    stop,
    cancel: () => stop(false),
  };
}
