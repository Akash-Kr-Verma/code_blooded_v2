import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Receipt } from 'lucide-react'
import { NetworkBadge } from '@/components/ui/NetworkBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

const typeConfig = {
  sent: {
    icon: ArrowUpRight,
    iconClass: 'from-neon-purple-dim/30 to-neon-purple/20 text-neon-purple',
  },
  received: {
    icon: ArrowDownLeft,
    iconClass: 'from-neon-green/20 to-neon-cyan/10 text-neon-green',
  },
  bills: {
    icon: Receipt,
    iconClass: 'from-neon-orange/20 to-neon-purple/10 text-neon-orange',
  },
}

function formatAmount(amount, currency = 'USD') {
  const prefix = amount >= 0 ? '+' : ''
  return `${prefix}${Math.abs(amount).toFixed(2)} ${currency}`
}

function formatTime(date) {
  return new Date(date).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function TransactionCard({ transaction, index = 0, onClick }) {
  const { icon: Icon, iconClass } = typeConfig[transaction.type] ?? typeConfig.sent
  const isPositive = transaction.amount >= 0
  const { scaleTap } = useMotion()

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate="visible"
      onClick={onClick}
      className={cn(
        'surface-interactive flex w-full items-center gap-3 p-4 text-left',
        'focus-ring',
      )}
      {...scaleTap}
    >
      <span
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br',
          iconClass,
        )}
      >
        <Icon className="size-5" strokeWidth={2} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-sm font-semibold text-white">{transaction.title}</p>
          <p
            className={cn(
              'shrink-0 font-mono text-sm font-semibold',
              isPositive ? 'text-neon-green' : 'text-white',
            )}
          >
            {formatAmount(transaction.amount, transaction.currency)}
          </p>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">{transaction.subtitle}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <NetworkBadge network={transaction.network} />
          <StatusBadge status={transaction.status} compact />
          <span className="text-[10px] text-muted-dim">{formatTime(transaction.date)}</span>
        </div>
      </div>
    </motion.button>
  )
}
