import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChatBubble } from '@/components/chat/ChatBubble'
import { ChatDateDivider } from '@/components/chat/ChatDateDivider'
import { groupMessagesWithDates } from '@/lib/groupMessages'
import { cn } from '@/lib/cn'

export function ChatMessageList({ messages, className }) {
  const endRef = useRef(null)
  const items = groupMessagesWithDates(messages)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length, messages])

  return (
    <div className={cn('relative min-h-0 flex-1', className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-canvas/90 to-transparent"
      />
      <motion.div
        role="log"
        aria-label="Chat messages"
        aria-relevant="additions"
        className={cn(
          'h-full overflow-y-auto overscroll-contain scrollbar-none',
          'space-y-3 px-0.5 py-3 sm:space-y-4',
          'mask-fade-y',
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((item) =>
            item.type === 'divider' ? (
              <ChatDateDivider key={item.id} label={item.label} />
            ) : (
              <ChatBubble key={item.id} message={item} />
            ),
          )}
        </AnimatePresence>
        <div ref={endRef} className="h-2 shrink-0" aria-hidden />
      </motion.div>
    </div>
  )
}
