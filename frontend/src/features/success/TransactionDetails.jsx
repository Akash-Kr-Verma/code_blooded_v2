import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { DetailRow } from '@/components/ui/DetailRow'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function TransactionDetails({
  amount,
  currency = 'USD',
  recipient,
  date,
  txId,
  network,
  note,
}) {
  const formattedDate = date
    ? new Date(date).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—'

  return (
    <GlassCard
      delay={0.35}
      className={cn(
        'overflow-hidden p-0',
        'border-neon-green/15 bg-gradient-to-b from-neon-green/5 to-transparent',
      )}
    >
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
        <div className="border-b border-white/10 px-5 py-4 text-center">
          <p className="text-sm text-muted">Amount sent</p>
          <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-white">
            {amount}
            <span className="ml-2 text-lg font-semibold text-neon-green">{currency}</span>
          </p>
        </div>

        <div className="divide-y divide-white/10 px-5">
          <DetailRow label="To" value={recipient} />
          {note && <DetailRow label="Note" value={note} />}
          {network && <DetailRow label="Network" value={network} />}
          <DetailRow label="Date" value={formattedDate} />
          <DetailRow label="TxID" value={txId} mono />
        </div>
      </motion.div>
    </GlassCard>
  )
}
