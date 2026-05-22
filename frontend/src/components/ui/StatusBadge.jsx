import { motion } from 'framer-motion'
import { Check, Clock, X } from 'lucide-react'
import { cn } from '@/lib/cn'

const config = {
  completed: {
    icon: Check,
    label: 'Completed',
    className: 'text-neon-green bg-neon-green/10 ring-neon-green/30',
    dot: 'bg-neon-green',
  },
  pending: {
    icon: Clock,
    label: 'Pending',
    className: 'text-neon-orange bg-neon-orange/10 ring-neon-orange/30',
    dot: 'bg-neon-orange',
  },
  failed: {
    icon: X,
    label: 'Failed',
    className: 'text-red-400 bg-red-400/10 ring-red-400/30',
    dot: 'bg-red-400',
  },
}

export function StatusBadge({ status = 'completed', compact = false, className }) {
  const { icon: Icon, label, className: statusClass, dot } = config[status] ?? config.completed

  if (compact) {
    return (
      <span className={cn('flex items-center gap-1.5', className)}>
        <motion.span
          className={cn('size-2 rounded-full', dot)}
          animate={status === 'pending' ? { opacity: [1, 0.4, 1] } : {}}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        <span className={cn('text-[10px] font-medium capitalize', statusClass.split(' ')[0])}>
          {label}
        </span>
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-semibold ring-1',
        statusClass,
        className,
      )}
    >
      <Icon className="size-3" strokeWidth={2.5} />
      {label}
    </span>
  )
}
