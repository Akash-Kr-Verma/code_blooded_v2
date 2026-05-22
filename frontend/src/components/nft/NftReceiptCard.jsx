import { motion } from 'framer-motion'
import { NftCubeVisual } from '@/components/nft/NftCubeVisual'
import { CollectibleBadge } from '@/components/nft/CollectibleBadge'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function NftReceiptCard({ receipt, className }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'relative overflow-hidden rounded-3xl p-5 sm:p-6',
        'glass-premium border-neon-purple/20',
        'shadow-[0_8px_48px_-12px_rgb(124_58_237/0.45)]',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neon-purple/15 via-transparent to-neon-blue/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-neon-purple/25 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center">
        <CollectibleBadge tokenId={receipt.tokenId} status={receipt.status} />
        <NftCubeVisual className="my-5 sm:my-6" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-purple">
          {receipt.title}
        </p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {receipt.amount}
          <span className="ml-2 text-lg font-semibold text-neon-cyan">{receipt.currency}</span>
        </p>
        <p className="mt-2 text-sm text-muted">{receipt.subtitle}</p>
      </div>
    </motion.div>
  )
}
