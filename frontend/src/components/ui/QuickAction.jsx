import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { useMotion } from '@/hooks/useMotion'

export function QuickAction({ icon: Icon, label, onClick, className }) {
  const { scaleTap } = useMotion()

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn('group flex flex-col items-center gap-2', className)}
      {...scaleTap}
    >
      <span
        className={cn(
          'flex size-14 items-center justify-center rounded-2xl',
          'glass transition-all duration-300',
          'group-hover:border-neon-purple/30 group-hover:shadow-neon-purple',
        )}
      >
        <Icon className="size-6 text-neon-purple" strokeWidth={1.75} />
      </span>
      <span className="max-w-[72px] text-center text-[11px] leading-tight font-medium text-muted">
        {label}
      </span>
    </motion.button>
  )
}
