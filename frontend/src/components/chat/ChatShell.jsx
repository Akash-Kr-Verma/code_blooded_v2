import { motion } from 'framer-motion'
import { ChatAmbient } from '@/components/chat/ChatAmbient'
import { cinematicEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ChatShell({ children, className }) {
  return (
    <motion.div
      variants={cinematicEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed inset-0 z-40 mx-auto flex max-w-md flex-col',
        'px-4 sm:px-6',
        'pt-[max(0.75rem,env(safe-area-inset-top))]',
        'pb-[max(0.5rem,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      <ChatAmbient />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </motion.div>
  )
}
