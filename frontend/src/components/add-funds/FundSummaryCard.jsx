import { motion } from 'framer-motion'
import { ArrowDownToLine, Clock, Fuel } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function FundSummaryCard({ network, amount, currency = 'Mock USD', className }) {
  const numericAmount = Number(amount) || 0

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={3}
      className={cn(
        'relative overflow-hidden rounded-2xl p-4',
        'glass-premium border-neon-cyan/20',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-neon-cyan/20 blur-2xl"
        animate={{ opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div className="relative space-y-3">
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <ArrowDownToLine className="size-3.5 text-neon-cyan" />
            You receive
          </span>
          <span className="font-mono text-lg font-bold text-white">
            {numericAmount > 0 ? numericAmount.toFixed(2) : '0.00'}{' '}
            <span className="text-sm font-semibold text-neon-cyan">{currency}</span>
          </span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Fuel className="size-3.5 text-neon-purple" />
            Network fee
          </span>
          <span className="text-sm font-medium text-white">{network.fee}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs text-muted">
            <Clock className="size-3.5 text-neon-purple" />
            Arrival time
          </span>
          <span className="text-sm font-medium text-white">{network.eta}</span>
        </motion.div>
        <motion.div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-3 py-2">
          <span className="text-xs text-muted">Deposit via</span>
          <span className="text-xs font-semibold text-white">
            {network.name} · {network.symbol}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
