import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function AnalyticsStatGrid({ widgets, className }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('mb-4 grid grid-cols-2 gap-3', className)}
    >
      {widgets.map((widget, i) => {
        const Icon = widget.icon
        return (
          <motion.div
            key={widget.id}
            variants={fadeUp}
            custom={i}
            className={cn(
              'surface-card relative overflow-hidden p-3.5',
              'border-neon-purple/15',
            )}
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-4 -top-4 size-16 rounded-full bg-neon-purple/20 blur-2xl"
              animate={{ opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            />
            <motion.div className="relative">
              <span className="flex size-8 items-center justify-center rounded-lg bg-neon-purple/15">
                <Icon className="size-4 text-neon-purple" strokeWidth={1.75} />
              </span>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-wide text-muted">
                {widget.label}
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold text-white">{widget.value}</p>
              <p
                className={cn(
                  'mt-1 text-[10px] font-semibold',
                  widget.positive ? 'text-neon-green' : 'text-neon-orange',
                )}
              >
                {widget.trend}
              </p>
            </motion.div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
