import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

export function ScanActionButton({ icon: Icon, label, onClick, className }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-1 flex-col items-center gap-2 rounded-2xl py-4',
        'glass transition-colors hover:bg-white/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple/50',
        className,
      )}
      {...scaleTap}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-neon-purple/15">
        <Icon className="size-6 text-neon-purple" strokeWidth={1.75} />
      </span>
      <span className="text-sm font-medium text-white/90">{label}</span>
    </motion.button>
  )
}
