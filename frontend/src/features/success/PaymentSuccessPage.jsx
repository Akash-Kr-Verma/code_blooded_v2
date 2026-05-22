import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gem, Home } from 'lucide-react'
import { Confetti } from '@/components/success/Confetti'
import { SuccessCheckmark } from '@/components/success/SuccessCheckmark'
import { GradientButton } from '@/components/ui/GradientButton'
import { TransactionDetails } from '@/features/success/TransactionDetails'
import { useMotion } from '@/hooks/useMotion'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

const defaultTransaction = {
  amount: '250.00',
  currency: 'Mock USD',
  recipient: 'Priya Sharma',
  date: new Date().toISOString(),
  txId: '0x7f3a9b2e1c4d8f6a0e5b3c7d9f1a2e4b6c8d0f2',
  network: 'Base Sepolia → Polygon',
  note: '',
}

export function PaymentSuccessPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { pageTransition } = useMotion()
  const tx = { ...defaultTransaction, ...state }

  return (
    <motion.div
      {...pageTransition}
      className={cn(
        'fixed inset-0 z-40 mx-auto flex max-w-md flex-col',
        'overflow-y-auto safe-fullscreen',
      )}
    >
      <Confetti />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_20%,rgb(16_185_129/0.15),transparent)]"
      />

      <div className="relative flex flex-1 flex-col">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-2 text-center"
        >
          <SuccessCheckmark />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="mb-6 text-center"
        >
          <h1 className="title-page">Payment Successful!</h1>
          <p className="subtitle-page mt-2">Your transfer has been confirmed on-chain</p>
        </motion.div>

        <TransactionDetails
          amount={tx.amount}
          currency={tx.currency}
          recipient={tx.recipient}
          date={tx.date}
          txId={tx.txId}
          network={tx.network}
          note={tx.note}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.45 }}
          className="mt-6 space-y-3"
        >
          <GradientButton
            size="lg"
            className="w-full gap-2"
            onClick={() => navigate('/receipts/nft', { state: tx })}
          >
            <Gem className="size-5" strokeWidth={1.75} />
            View NFT Receipt
          </GradientButton>
          <GradientButton
            variant="glass"
            size="lg"
            className="w-full gap-2"
            onClick={() => navigate('/')}
          >
            <Home className="size-5" strokeWidth={1.75} />
            Back to Home
          </GradientButton>
        </motion.div>
      </div>
    </motion.div>
  )
}
