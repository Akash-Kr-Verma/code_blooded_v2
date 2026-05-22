import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'

export function CollectibleBadge({ tokenId, status = 'Minted', className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.25, type: 'spring', stiffness: 300, damping: 22 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1.5',
        'bg-gradient-to-r from-neon-purple/20 to-neon-cyan/10',
        'ring-1 ring-neon-purple/35 shadow-neon-purple',
        className,
      )}
    >
      <Sparkles className="size-3.5 text-neon-cyan" strokeWidth={2} />
      <span className="text-xs font-bold tracking-wide text-white">{tokenId}</span>
      <span className="rounded-md bg-neon-green/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-neon-green">
        {status}
      </span>
    </motion.div>
  )
}
