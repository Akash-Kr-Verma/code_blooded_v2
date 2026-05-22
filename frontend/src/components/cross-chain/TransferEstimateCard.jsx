import { motion } from 'framer-motion'
import { Clock, Fuel, Route } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function TransferEstimateCard({
  estimate,
  source,
  destination,
  amount,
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
        'rounded-2xl p-4 glass-premium border-white/[0.06]',
        className,
      )}
    >
      <motion.h2 className="mb-3 text-sm font-semibold text-white/80">
        Transfer details
      </motion.h2>
      <motion.div className="space-y-3">
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Route className="size-3.5 text-neon-purple" />
            Route
          </span>
          <span className="text-right text-sm font-medium text-white">
            {source.name} → {destination.name}
          </span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Clock className="size-3.5 text-neon-cyan" />
            Est. transfer time
          </span>
          <span className="text-sm font-semibold text-neon-cyan">{estimate.eta}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Fuel className="size-3.5 text-neon-purple" />
            Bridge fee
          </span>
          <span className="text-sm font-medium text-white">{estimate.fee}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
          <span className="text-xs text-muted">You send</span>
          <span className="font-mono text-sm font-bold text-white">
            {numericAmount > 0 ? numericAmount.toFixed(2) : '0.00'} {currency}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
