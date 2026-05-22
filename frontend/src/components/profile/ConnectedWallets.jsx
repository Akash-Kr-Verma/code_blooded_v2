import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Plus, Wallet } from 'lucide-react'
import { NetworkBadge } from '@/components/ui/NetworkBadge'
import { ProfileSection } from '@/components/profile/ProfileSection'
import { truncateAddress } from '@/features/profile/data/profile'
import { fadeUp, scaleTap } from '@/lib/motion'
import { cn } from '@/lib/cn'

function WalletRow({ wallet, index, onCopy }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wallet.address)
      setCopied(true)
      onCopy?.(wallet.id)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="flex items-center gap-3 px-4 py-3.5"
    >
      <span
        className={cn(
          'flex size-11 shrink-0 items-center justify-center rounded-xl',
          wallet.isPrimary
            ? 'gradient-primary text-white shadow-neon-purple'
            : 'bg-white/5 text-neon-cyan',
        )}
      >
        <Wallet className="size-5" strokeWidth={1.75} />
      </span>
      <motion.div className="min-w-0 flex-1">
        <motion.div className="flex items-center gap-2">
          <p className="truncate text-sm font-semibold text-white">{wallet.name}</p>
          {wallet.isPrimary ? (
            <span className="shrink-0 rounded-md bg-neon-purple/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-neon-purple">
              Primary
            </span>
          ) : null}
        </motion.div>
        <motion.div className="mt-1 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted">
            {truncateAddress(wallet.address)}
          </span>
          <NetworkBadge network={wallet.network} />
        </motion.div>
        <p className="mt-1 font-mono text-sm font-semibold text-neon-cyan">
          {wallet.balance} {wallet.currency}
        </p>
      </motion.div>
      <motion.button
        type="button"
        aria-label="Copy wallet address"
        onClick={handleCopy}
        className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted hover:text-white"
        {...scaleTap}
      >
        {copied ? (
          <Check className="size-4 text-neon-green" />
        ) : (
          <Copy className="size-4" />
        )}
      </motion.button>
    </motion.div>
  )
}

export function ConnectedWallets({ wallets, onAddWallet, className }) {
  return (
    <ProfileSection
      title="Connected wallets"
      className={className}
      action={
        <motion.button
          type="button"
          onClick={onAddWallet}
          className="flex items-center gap-1 text-xs font-semibold text-neon-purple"
          {...scaleTap}
        >
          <Plus className="size-3.5" />
          Add
        </motion.button>
      }
    >
      {wallets.map((wallet, i) => (
        <WalletRow key={wallet.id} wallet={wallet} index={i} />
      ))}
    </ProfileSection>
  )
}
