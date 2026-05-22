import { motion } from 'framer-motion'
import { ChatInput } from '@/components/chat/ChatInput'
import { QuickSuggestionsBar } from '@/components/chat/QuickSuggestionsBar'
import { dockEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ChatComposer({
  input,
  onInputChange,
  onSend,
  suggestions,
  onSuggestionSelect,
  disabled,
  placeholder,
  className,
}) {
  return (
    <motion.footer
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'relative z-20 mt-2 shrink-0',
        'rounded-3xl p-3 pt-2',
        'bg-canvas-elevated/80 backdrop-blur-2xl',
        'ring-1 ring-white/10',
        'shadow-[0_-8px_40px_-8px_rgb(0_0_0/0.6),0_0_1px_0_rgb(255_255_255/0.08)_inset]',
        'sm:mt-3 sm:p-4',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"
      />
      <QuickSuggestionsBar
        suggestions={suggestions}
        onSelect={onSuggestionSelect}
        disabled={disabled}
        className="mb-3"
      />
      <ChatInput
        value={input}
        onChange={onInputChange}
        onSend={onSend}
        disabled={disabled}
        placeholder={placeholder}
      />
      <p className="mt-2 text-center text-[10px] text-muted-dim">
        Secured by on-chain encryption · Web3 Pay
      </p>
    </motion.footer>
  )
}
