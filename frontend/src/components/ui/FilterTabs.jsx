import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function FilterTabs({
  options,
  value,
  onChange,
  className,
  layoutId = 'filter-tabs-active',
}) {
  const { scaleTap } = useMotion()

  return (
    <div className={cn('flex gap-1.5 overflow-x-auto rounded-2xl bg-white/[0.03] p-1 ring-1 ring-white/10', className)}>
      {options.map((option) => {
        const active = value === option.value
        return (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'relative shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200',
              active ? 'text-white' : 'text-muted hover:text-white/85',
            )}
            {...scaleTap}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-xl gradient-primary shadow-neon-purple"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
