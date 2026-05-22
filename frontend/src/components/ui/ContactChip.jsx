import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

const avatarColors = {
  purple: 'from-neon-purple-dim to-neon-purple',
  blue: 'from-neon-blue to-neon-cyan',
  orange: 'from-neon-orange to-neon-purple',
  green: 'from-neon-green to-neon-cyan',
}

export function ContactChip({ name, initial, color = 'purple', selected, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="flex shrink-0 flex-col items-center gap-2"
      {...scaleTap}
    >
      <span
        className={cn(
          'flex size-14 items-center justify-center rounded-2xl text-lg font-bold text-white',
          'bg-gradient-to-br transition-all duration-200',
          avatarColors[color],
          selected
            ? 'ring-2 ring-neon-purple ring-offset-2 ring-offset-canvas shadow-neon-purple'
            : 'opacity-90 hover:opacity-100',
        )}
      >
        {initial}
      </span>
      <span
        className={cn(
          'max-w-[64px] truncate text-xs font-medium',
          selected ? 'text-neon-purple' : 'text-muted',
        )}
      >
        {name}
      </span>
    </motion.button>
  )
}
