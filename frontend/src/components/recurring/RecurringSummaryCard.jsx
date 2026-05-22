import { motion } from 'framer-motion'
import { Calendar, Wallet } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function RecurringSummaryCard({
  service,
  amount,
  frequency,
  nextPayment,
  currency = 'Mock USD',
  className,
}) {
  const numericAmount = Number(amount) || 0

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={3}
      className={cn(
        'rounded-2xl p-4 glass-premium border-neon-cyan/20',
        className,
      )}
    >
      <motion.h2 className="mb-3 text-sm font-semibold text-white/80">
        Schedule preview
      </motion.h2>
      <motion.div className="space-y-3">
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Wallet className="size-3.5 text-neon-purple" />
            Service
          </span>
          <span className="text-sm font-medium text-white">{service.name}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted">Amount per cycle</span>
          <span className="font-mono text-sm font-bold text-neon-cyan">
            {numericAmount > 0 ? numericAmount.toFixed(2) : '0.00'} {currency}
          </span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted">Frequency</span>
          <span className="text-sm font-medium text-white">{frequency.label}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Calendar className="size-3.5 text-neon-cyan" />
            Next payment
          </span>
          <span className="text-sm font-semibold text-white">{nextPayment}</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
