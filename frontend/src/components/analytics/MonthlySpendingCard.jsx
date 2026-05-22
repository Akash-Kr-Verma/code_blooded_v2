import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, TrendingUp } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function MonthlySpendingCard({ data, className }) {
  const reduced = useReducedMotion()
  const isUp = data.changePercent > 0
  const budgetUsed = Math.min(100, Math.round((data.total / data.budget) * 100))

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'surface-panel relative mb-4 overflow-hidden border-neon-purple/20 p-5 shadow-neon-purple',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full bg-neon-purple/30 blur-3xl"
        animate={reduced ? undefined : { opacity: [0.35, 0.55, 0.35] }}
        transition={reduced ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neon-purple">
            {data.monthLabel}
          </p>
          <p className="mt-2 text-sm text-muted">Total spending</p>
          <p className="stat-value mt-1">
            {data.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            <span className="ml-2 text-base font-semibold text-white/70">{data.currency}</span>
          </p>
        </div>
        <span
          className={cn(
            'flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold',
            isUp ? 'bg-neon-orange/15 text-neon-orange' : 'bg-neon-green/15 text-neon-green',
          )}
        >
          {isUp ? (
            <ArrowUpRight className="size-3.5" />
          ) : (
            <ArrowDownRight className="size-3.5" />
          )}
          {Math.abs(data.changePercent)}%
        </span>
      </div>

      <div className="relative mt-5">
        <div className="mb-2 flex justify-between text-xs text-muted">
          <span>Budget used</span>
          <span className="font-medium text-white">{budgetUsed}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full gradient-accent-bar"
            initial={{ width: 0 }}
            animate={{ width: `${budgetUsed}%` }}
            transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <TrendingUp className="size-3.5 text-neon-cyan" />
          vs last month:{' '}
          <span className="text-white/90">
            {data.previousTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}{' '}
            {data.currency}
          </span>
        </p>
      </div>
    </motion.div>
  )
}
