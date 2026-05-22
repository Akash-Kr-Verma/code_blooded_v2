import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

export function QuickSuggestion({ children, onClick, disabled, className }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'group relative shrink-0 overflow-hidden rounded-full px-4 py-2.5',
        'text-xs font-semibold text-white/95 sm:text-sm',
        'bg-white/[0.06] ring-1 ring-white/10',
        'transition-all duration-300',
        'hover:bg-neon-purple/15 hover:ring-neon-purple/40 hover:shadow-[0_0_20px_-4px_rgb(168_85_247/0.5)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple/60',
        'disabled:pointer-events-none disabled:opacity-35',
        className,
      )}
      {...scaleTap}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(135deg, rgb(124 58 237 / 0.15), rgb(34 211 238 / 0.08))',
        }}
      />
      <span className="relative flex items-center gap-1.5">
        <Sparkles className="size-3.5 text-neon-purple opacity-70 group-hover:opacity-100" />
        {children}
      </span>
    </motion.button>
  )
}
