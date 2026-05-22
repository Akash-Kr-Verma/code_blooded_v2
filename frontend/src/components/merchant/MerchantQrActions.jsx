import { motion } from 'framer-motion'
import { QrCode, Share2 } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { dockEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function MerchantQrActions({
  onGenerate,
  onShare,
  canGenerate,
  canShare,
  generating = false,
  className,
}) {
  return (
    <motion.div
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn('space-y-3', className)}
    >
      <GradientButton
        size="lg"
        className="w-full gap-2 shadow-neon-purple"
        disabled={!canGenerate || generating}
        onClick={onGenerate}
      >
        <QrCode className="size-5" strokeWidth={1.75} />
        {generating ? 'Generating…' : 'Generate QR'}
      </GradientButton>
      <GradientButton
        variant="glass"
        size="lg"
        className="w-full gap-2"
        disabled={!canShare}
        onClick={onShare}
      >
        <Share2 className="size-5" strokeWidth={1.75} />
        Share QR
      </GradientButton>
    </motion.div>
  )
}
