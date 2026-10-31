import { motion } from 'framer-motion';
import type { Message } from '@/types/hermes';
import { parseMarkdown } from '@/lib/markdown';
import { KymAvatar } from './KymAvatar';

interface HermesMessageProps {
  message: Message;
}

export function HermesMessage({ message }: HermesMessageProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className={`flex gap-2.5 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar de HERMES */}
        {!isUser && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-400 p-[1px] flex items-center justify-center self-end mb-1 shadow-sm">
            <KymAvatar className="h-full w-full" />
          </div>
        )}

        {/* Bulle de message */}
        <div>
          <div
            className={`px-4 py-3.5 rounded-2xl text-[13.5px] font-sans shadow-md select-text ${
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

          {/* Horodatage */}
          <span className={`text-[9px] text-white/40 block mt-1 px-1 select-none ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
