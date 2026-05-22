import { motion } from 'framer-motion'
import { ExternalLink, Share2 } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { dockEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ReceiptActions({ explorerUrl, onShare, className }) {
  const handleShare = async () => {
    if (onShare) {
      onShare()
      return
    }
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Web3 Pay NFT Receipt',
          text: 'View my on-chain payment receipt',
          url: window.location.href,
        })
      } catch {
        /* user cancelled */
      }
    }
  }

  return (
    <motion.div
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn('space-y-3', className)}
    >
      <GradientButton
        size="lg"
        className="w-full gap-2"
        onClick={() => window.open(explorerUrl, '_blank', 'noopener,noreferrer')}
      >
        <ExternalLink className="size-5" strokeWidth={1.75} />
        View on Explorer
      </GradientButton>
      <GradientButton variant="glass" size="lg" className="w-full gap-2" onClick={handleShare}>
        <Share2 className="size-5" strokeWidth={1.75} />
        Share Receipt
      </GradientButton>
    </motion.div>
  )
}
