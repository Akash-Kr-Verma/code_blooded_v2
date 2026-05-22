import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Share2 } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { dockEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ShareRequestActions({ shareText, payload, className }) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Web3 Pay — Payment Request',
          text: shareText,
        })
        return
      } catch {
        /* user cancelled or unavailable */
      }
    }
    await copyToClipboard(shareText)
  }

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  const handleCopyLink = () => copyToClipboard(payload)

  return (
    <motion.div
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn('space-y-3', className)}
    >
      <GradientButton size="lg" className="w-full gap-2 shadow-neon-purple" onClick={handleShare}>
        <Share2 className="size-5" strokeWidth={1.75} />
        Share Request
      </GradientButton>
      <GradientButton variant="glass" size="lg" className="w-full gap-2" onClick={handleCopyLink}>
        {copied ? (
          <Check className="size-5 text-neon-green" strokeWidth={1.75} />
        ) : (
          <Copy className="size-5" strokeWidth={1.75} />
        )}
        {copied ? 'Copied!' : 'Copy payment link'}
      </GradientButton>
    </motion.div>
  )
}
