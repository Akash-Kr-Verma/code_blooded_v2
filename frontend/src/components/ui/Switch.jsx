import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

const sizes = {
  sm: { track: 'h-7 w-12', thumb: 'size-5', on: 'left-6', off: 'left-1' },
  md: { track: 'h-8 w-14', thumb: 'size-6', on: 'left-7', off: 'left-1' },
}

export function Switch({
  checked,
  onChange,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}) {
  const s = sizes[size]

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative shrink-0 rounded-full transition-colors duration-200',
        checked ? 'bg-neon-purple' : 'bg-white/15',
        s.track,
        className,
      )}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={cn(
          'absolute top-1 rounded-full bg-white shadow-md',
          s.thumb,
          checked ? s.on : s.off,
        )}
      />
    </button>
  )
}
