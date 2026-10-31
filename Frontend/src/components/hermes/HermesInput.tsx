import React, { useState, useRef, useEffect } from 'react';
import { Mic, Send, Smile, X, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useVoiceRecorder } from '@/hooks/useVoiceRecorder';
import { SpectrumVisualizer } from './SpectrumVisualizer';

interface HermesInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
  lang: 'fr' | 'en';
}

const EMOJIS = [
  '😀', '😄', '😊', '👍', '👏', '🙏', '💪', '🎉',
  '🚀', '💡', '❤️', '🔥', '👀', '✨', '😉', '🤝',
  '✅', '📌', '⭐', '🌈', '😎', '🤗', '🙌', '💬',
  '📅', '☕', '🎯', '🧠',
];

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function HermesInput({ onSend, disabled, lang }: HermesInputProps) {
  const [value, setValue] = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const {
    isRecording,
    transcript,
    elapsed,
    analyser,
    supported,
    start,
    stop,
    cancel,
  } = useVoiceRecorder({
    lang,
    onTranscript: (text) => onSend(text),
    onError: (message) => setMicError(message),
  });

  // Auto-ajuster la hauteur du textarea en fonction du texte saisi
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [value]);

  // Enregistrement "hold-to-talk" : on écoute le relâchement au niveau global.
  useEffect(() => {
    if (!isRecording) return;
    const handleUp = () => stop(true);
    const handleCancel = () => cancel();
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
    document.body.style.userSelect = 'none';
    return () => {
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
      document.body.style.userSelect = '';
    };
  }, [isRecording, stop, cancel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const isButtonEnabled = value.trim().length > 0 && !disabled;

  const insertEmoji = (emoji: string) => {
    setValue((v) => v + emoji);
    setEmojiOpen(false);
    textareaRef.current?.focus();
  };

  const handleMicDown = (e: React.PointerEvent) => {
    if (disabled || !supported) return;
    e.preventDefault();
    setMicError(null);
    start();
  };

  // --- Mode enregistrement vocal actif (style WhatsApp) ---
  if (isRecording) {
    return (
      <div className="p-3.5 border-t border-white/[0.08] bg-slate-950/30 backdrop-blur-xl select-none">
        <div className="relative flex flex-col gap-2.5 rounded-2xl bg-white/[0.04] border border-purple-500/30 px-4 py-3 shadow-[inset_0_1px_3px_rgba(255,255,255,0.03)]">
          <div className="flex items-center gap-2.5 w-full">
            <span className="flex items-center gap-2 text-rose-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <Volume2 className="w-4 h-4" />
            </span>
            <span className="text-white/70 text-xs font-mono tabular-nums">
              {formatElapsed(elapsed)}
            </span>
            <span className="flex-1" />
            <button
              type="button"
              onClick={cancel}
              title={lang === 'fr' ? 'Annuler' : 'Cancel'}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <SpectrumVisualizer analyser={analyser} active={isRecording} />

          <p className="text-white/90 text-[12.5px] text-center leading-snug min-h-[18px] font-sans">
            {transcript || (lang === 'fr' ? 'Parlez…' : 'Speak…')}
          </p>
          <p className="text-white/35 text-[10px] text-center font-sans">
            {lang === 'fr'
              ? 'Relâchez le bouton pour envoyer'
              : 'Release the button to send'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3.5 border-t border-white/[0.08] bg-slate-950/30 backdrop-blur-xl select-none"
    >
      <div className="relative flex items-center bg-white/[0.04] border border-white/[0.12] hover:border-white/[0.18] focus-within:border-purple-500/50 rounded-2xl px-2 py-1.5 transition-all shadow-[inset_0_1px_3px_rgba(255,255,255,0.03)]">
        {/* Bouton Emoji (remplace l'ancien bouton pièce jointe, qui ne faisait rien) */}
        <button
          type="button"
          onClick={() => setEmojiOpen((o) => !o)}
          disabled={disabled}
          title={lang === 'fr' ? 'Emojis' : 'Emojis'}
          className="w-8 h-8 rounded-xl flex items-center justify-center text-white/35 hover:text-white/70 hover:bg-white/[0.04] disabled:opacity-40 transition-all cursor-pointer"
        >
          <Smile className="w-4 h-4" />
        </button>

        {/* Champ de saisie extensible */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            lang === 'fr'
              ? 'Posez une question à Kym...'
              : 'Ask Kym a question...'
          }
          disabled={disabled}
          rows={1}
          className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-white placeholder-white/35 text-[12.5px] px-2.5 resize-none max-h-[120px] overflow-y-auto leading-relaxed py-1 font-sans"
        />

        {/* Bouton Micro : maintenir pour enregistrer (hold-to-talk) */}
        <button
          type="button"
          onPointerDown={handleMicDown}
          disabled={disabled || !supported}
          title={
            supported
              ? lang === 'fr'
                ? 'Enregistrement vocal — maintenir pour parler'
                : 'Voice recording — hold to talk'
              : lang === 'fr'
                ? 'Reconnaissance vocale non supportée'
                : 'Speech recognition not supported'
          }
          className="w-8 h-8 rounded-xl flex items-center justify-center text-white/35 hover:text-white/70 hover:bg-white/[0.04] disabled:opacity-40 transition-all cursor-pointer touch-none"
        >
          <Mic className="w-4 h-4" />
        </button>

        {/* Bouton Envoyer */}
        <motion.button
          type="submit"
          disabled={!isButtonEnabled}
          className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-400 text-white disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_12px_rgba(168,85,247,0.25)] cursor-pointer"
          whileHover={{ scale: isButtonEnabled ? 1.05 : 1 }}
          whileTap={{ scale: isButtonEnabled ? 0.95 : 1 }}
        >
          <Send className="w-3.5 h-3.5" />
        </motion.button>
      </div>

      {/* Message d'erreur micro éventuel */}
      {micError && (
        <p className="text-rose-300/90 text-[11px] mt-2 px-1 font-sans">{micError}</p>
      )}

      {/* Palette d'emojis */}
      {emojiOpen && (
        <div className="grid grid-cols-6 gap-1 mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-2 max-h-40 overflow-y-auto backdrop-blur-xl sm:grid-cols-8">
          {EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => insertEmoji(emoji)}
              className="text-lg hover:bg-white/10 rounded-lg p-1 transition-colors cursor-pointer"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
