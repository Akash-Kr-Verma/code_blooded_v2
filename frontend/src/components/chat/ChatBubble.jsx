import { motion } from 'framer-motion'
import { MiniAiAvatar } from '@/components/chat/MiniAiAvatar'
import { cn } from '@/lib/cn'
import { messageEnter, springLayout } from '@/lib/motion'

const bubbleStyles = {
  user: {
    row: 'justify-end',
    bubble: [
      'rounded-2xl rounded-br-md',
      'bg-gradient-to-br from-neon-purple-dim via-neon-purple to-neon-blue',
      'shadow-[0_4px_24px_-4px_rgb(124_58_237/0.5),inset_0_1px_0_0_rgb(255_255_255/0.15)]',
      'text-white',
    ],
    time: 'text-white/55',
  },
  assistant: {
    row: 'justify-start gap-2.5',
    bubble: [
      'rounded-2xl rounded-bl-md',
      'glass-premium border-neon-purple/15',
      'shadow-[0_4px_32px_-8px_rgb(168_85_247/0.35),inset_0_1px_0_0_rgb(255_255_255/0.08)]',
    ],
    time: 'text-muted-dim',
  },
}

export function ChatBubble({ message }) {
  const isUser = message.role === 'user'
  const styles = bubbleStyles[message.role] ?? bubbleStyles.assistant

  return (
    <motion.div
      layout
      variants={messageEnter}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={springLayout}
      className={cn('flex w-full', styles.row)}
    >
      {!isUser && <MiniAiAvatar className="mt-1" />}

      <motion.div
        className={cn(
          'max-w-[min(82%,18rem)] sm:max-w-[min(78%,20rem)]',
          'px-4 py-3',
          styles.bubble,
        )}
      >
        <p className="text-[15px] leading-relaxed tracking-tight break-words">{message.content}</p>
        {message.timestamp && (
          <p className={cn('mt-2 text-[10px] font-medium tabular-nums', styles.time)}>
            {message.timestamp}
          </p>
        )}
      </motion.div>
    </motion.div>
  )
}
