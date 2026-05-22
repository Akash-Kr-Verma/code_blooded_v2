import { motion } from 'framer-motion'
import { Mic, Send } from 'lucide-react'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  placeholder = 'Ask anything...',
  className,
}) {
  const canSend = Boolean(value?.trim()) && !disabled

  const handleSubmit = (e) => {
    e.preventDefault()
    if (canSend) onSend?.(value.trim())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex items-center gap-2 rounded-2xl p-2',
        'glass-premium ring-1 ring-white/10',
        'transition-shadow duration-300',
        'focus-within:ring-neon-purple/35 focus-within:shadow-[0_0_32px_-8px_rgb(168_85_247/0.45)]',
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        aria-label="Voice input"
        className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-white/5 hover:text-white disabled:opacity-40"
      >
        <Mic className="size-5" strokeWidth={1.75} />
      </button>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        enterKeyHint="send"
        className={cn(
          'min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-white outline-none',
          'placeholder:text-muted-dim/80 disabled:opacity-50',
        )}
      />

      <motion.button
        type="submit"
        disabled={!canSend}
        className={cn(
          'relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl',
          'transition-all duration-300',
          canSend
            ? 'gradient-primary text-white shadow-neon-purple'
            : 'bg-white/5 text-muted',
        )}
        {...scaleTap}
        aria-label="Send message"
      >
        {canSend && (
          <motion.span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
        <Send className="relative size-5" strokeWidth={2} />
      </motion.button>
    </form>
  )
}
