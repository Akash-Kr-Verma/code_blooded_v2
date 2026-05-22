import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'
import { getMaxWeeklyAmount } from '@/features/analytics/data/analytics'

export function SpendingChart({ data, className }) {
  const max = getMaxWeeklyAmount(data)

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={1}
      className={cn('surface-card p-4', className)}
    >
      <motion.div className="mb-4 flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-wide text-white/75">Weekly spending</h2>
        <span className="text-xs text-muted">Last 7 days</span>
      </motion.div>

      <motion.div className="flex h-36 items-end justify-between gap-1.5 sm:gap-2">
        {data.map((point, i) => {
          const heightPct = (point.amount / max) * 100
          const isPeak = point.amount === max
          return (
            <motion.div
              key={point.day}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <motion.div
                className="relative flex w-full max-w-[36px] flex-1 items-end justify-center"
              >
                <motion.div
                  className={cn(
                    'w-full min-h-[4px] rounded-t-lg',
                    isPeak
                      ? 'bg-gradient-to-t from-neon-purple-dim via-neon-purple to-neon-cyan shadow-neon-purple'
                      : 'bg-gradient-to-t from-neon-purple/40 to-neon-blue/60',
                  )}
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{
                    delay: 0.15 + i * 0.06,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ maxHeight: '100%' }}
                />
                {isPeak ? (
                  <motion.span
                    className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neon-purple/20 px-1.5 py-0.5 text-[9px] font-bold text-neon-purple"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.06 }}
                  >
                    ${point.amount}
                  </motion.span>
                ) : null}
              </motion.div>
              <span
                className={cn(
                  'text-[10px] font-medium',
                  isPeak ? 'text-neon-purple' : 'text-muted-dim',
                )}
              >
                {point.day}
              </span>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
