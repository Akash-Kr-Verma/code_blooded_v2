import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { NftReceiptCard } from '@/components/nft/NftReceiptCard'
import { ReceiptDetailsPanel } from '@/components/nft/ReceiptDetailsPanel'
import { ReceiptActions } from '@/components/nft/ReceiptActions'
import { mapStateToReceipt } from '@/features/receipts/data/receipt'
import { cinematicEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function NftReceiptPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const receipt = mapStateToReceipt(state)

  return (
    <motion.div
      variants={cinematicEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-y-auto',
        'px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6',
        'pt-[max(1rem,env(safe-area-inset-top))]',
        'bg-canvas/98',
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 mx-auto max-w-md bg-mesh-ai"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 mx-auto max-w-md bg-[radial-gradient(ellipse_70%_50%_at_50%_15%,rgb(168_85_247/0.2),transparent)]"
      />

      <motion.div className="relative flex flex-1 flex-col">
        <ScreenHeader
          title="NFT Receipt"
          onBack={() => navigate(-1)}
          className="mb-4 shrink-0"
        />

        <p className="mb-4 text-center text-sm text-muted">
          Your collectible proof of payment — verified on-chain
        </p>

        <NftReceiptCard receipt={receipt} className="mb-4" />
        <ReceiptDetailsPanel receipt={receipt} className="mb-6" />
        <ReceiptActions explorerUrl={receipt.explorerUrl} />
      </motion.div>
    </motion.div>
  )
}
