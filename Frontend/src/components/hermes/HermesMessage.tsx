import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import type { Message } from '@/types/hermes';
import { parseMarkdown } from '@/lib/markdown';
import { KymAvatar } from './KymAvatar';

interface HermesMessageProps {
  message: Message;
}

export function HermesMessage({ message }: HermesMessageProps) {
  const isUser = message.role === 'user';

  const downloadAttachment = () => {
    if (!message.attachment) return;
    let content: BlobPart = message.attachment.content;
    if (message.attachment.encoding === 'base64') {
      const binary = atob(message.attachment.content);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      content = bytes.buffer as ArrayBuffer;
    }
    const blob = new Blob([content], { type: message.attachment.mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = message.attachment.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <motion.div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className={`flex w-fit max-w-[78%] min-w-0 gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar de HERMES */}
        {!isUser && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-400 p-[1px] flex items-center justify-center self-end mb-1 shadow-sm">
            <KymAvatar className="h-full w-full" />
          </div>
        )}

        {/* Bulle de message */}
        <div className="w-full min-w-0">
          <div
            className={`w-fit max-w-full px-4 py-3.5 rounded-2xl text-[13.5px] font-sans shadow-md select-text ${
              isUser
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-tr-sm border border-white/10'
                : 'bg-white/[0.06] border border-white/[0.10] text-white/90 rounded-tl-sm backdrop-blur-xl'
            }`}
          >
            <div
              className="break-words leading-relaxed"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(message.content) }}
            />
          </div>

          {message.attachment && (
            <div className="mt-2 grid w-full min-w-0 grid-cols-[auto,minmax(0,1fr)] items-center gap-x-2 gap-y-2 rounded-xl border border-violet-300/20 bg-violet-400/[0.08] p-2.5">
              <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.07] text-violet-200">
                <FileText className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-white/90">{message.attachment.filename}</p>
                <p className="mt-0.5 text-[10px] text-white/45">PDF · {Math.max(1, Math.ceil(message.attachment.content.length * (message.attachment.encoding === 'base64' ? 0.75 : 1) / 1024))} Ko</p>
              </div>
              <button
                type="button"
                onClick={downloadAttachment}
                className="col-start-2 inline-flex min-h-9 w-full min-w-0 items-center justify-center gap-1.5 rounded-lg border border-violet-200/20 bg-violet-300/15 px-2 text-[11px] font-semibold text-white transition-colors hover:bg-violet-300/25"
              >
                <Download className="h-3.5 w-3.5" />
                {message.attachment.filename.startsWith('fiche-') ? 'Télécharger' : 'Download'}
              </button>
            </div>
          )}

          {/* Horodatage */}
          <span className={`text-[9px] text-white/40 block mt-1 px-1 select-none ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
