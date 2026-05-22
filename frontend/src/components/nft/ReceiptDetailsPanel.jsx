import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { DetailRow } from '@/components/ui/DetailRow'
import { NetworkBadge } from '@/components/ui/NetworkBadge'
import { formatReceiptDate, truncateHash } from '@/features/receipts/data/receipt'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ReceiptDetailsPanel({ receipt, className }) {
  const [copied, setCopied] = useState(false)

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(receipt.txHash)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={1}
      className={cn('glass-premium overflow-hidden rounded-2xl', className)}
    >
      <motion.div className="border-b border-white/10 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          On-chain details
        </p>
      </motion.div>
      <motion.div className="divide-y divide-white/10 px-4">
        <DetailRow label="From" value={receipt.sender} />
        <DetailRow label="To" value={receipt.recipient} />
        <motion.div className="flex items-center justify-between gap-4 py-3">
          <span className="text-sm text-muted">Network</span>
          <NetworkBadge network={receipt.network} />
        </motion.div>
        <DetailRow label="Date" value={formatReceiptDate(receipt.date)} />
        <motion.div className="py-3">
          <motion.div className="flex items-start justify-between gap-3">
            <span className="shrink-0 text-sm text-muted">Tx Hash</span>
            <button
              type="button"
              onClick={copyHash}
              className="group flex min-w-0 items-center gap-2 text-right"
            >
              <span className="font-mono text-xs break-all text-white group-hover:text-neon-cyan">
                {truncateHash(receipt.txHash, 10, 8)}
              </span>
              {copied ? (
                <Check className="size-4 shrink-0 text-neon-green" />
              ) : (
                <Copy className="size-4 shrink-0 text-muted group-hover:text-white" />
              )}
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
