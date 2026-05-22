import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function CategoryTabs({ categories, value, onChange, className }) {
  const { scaleTap } = useMotion()

  return (
    <motion.div
      className={cn('page-bleed flex gap-2 overflow-x-auto pb-1 scrollbar-none', className)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {categories.map((cat) => {
        const active = value === cat.value
        const Icon = cat.icon
        return (
          <motion.button
            key={cat.value}
            type="button"
            onClick={() => onChange(cat.value)}
            className={cn(
              'relative flex min-w-[76px] shrink-0 flex-col items-center gap-2 rounded-2xl border px-3 py-3.5 transition-colors duration-200',
              active ? 'glass-premium surface-selected' : 'border-white/10 glass hover:border-white/20',
            )}
            {...scaleTap}
          >
            {active && (
              <motion.span
                layoutId="recharge-category-glow"
                className="absolute inset-0 rounded-2xl bg-gradient-to-b from-neon-purple/20 to-transparent"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span
              className={cn(
                'relative flex size-10 items-center justify-center rounded-xl',
                active
                  ? 'gradient-primary text-white shadow-neon-purple'
                  : 'bg-white/5 text-muted',
              )}
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <span
              className={cn(
                'relative text-xs font-semibold',
                active ? 'text-white' : 'text-muted',
              )}
            >
              {cat.label}
            </span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}
