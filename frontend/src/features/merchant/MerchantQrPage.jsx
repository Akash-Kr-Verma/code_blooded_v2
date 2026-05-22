import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  MerchantProfileCard,
  MerchantQrDisplay,
  MerchantQrActions,
} from '@/components/merchant'
import { AmountInput } from '@/components/ui/AmountInput'
import { InfoBanner } from '@/components/ui/InfoBanner'
import { useAmountField } from '@/hooks/useAmountField'
import { useAuth } from '@/context/AuthContext'
import {
  buildMerchantPaymentPayload,
  buildMerchantShareText,
  defaultMerchant,
} from '@/features/merchant/data/merchant'
import { fadeUp } from '@/lib/motion'

export function MerchantQrPage() {
  const { user } = useAuth()
  const displayEmail = user?.email || user?.phone || 'Anonymous Merchant'
  const displayWallet = user?.wallet_address || defaultMerchant.id

  const [merchantName, setMerchantName] = useState(displayEmail)
  const { amount, onAmountChange, isValid } = useAmountField()
  const [payload, setPayload] = useState('')
  const [generated, setGenerated] = useState(false)
  const [generating, setGenerating] = useState(false)

  const canGenerate = merchantName.trim().length >= 2 && isValid

  const shareText = useMemo(() => {
    if (!generated || !payload) return ''
    return buildMerchantShareText({ merchantName, amount, payload })
  }, [generated, payload, merchantName, amount])

  const handleAmountChange = (e) => {
    onAmountChange(e)
    setGenerated(false)
    setPayload('')
  }

  const handleNameChange = (name) => {
    setMerchantName(name)
    setGenerated(false)
    setPayload('')
  }

  const handleGenerate = async () => {
    if (!canGenerate) return
    setGenerating(true)
    await new Promise((r) => setTimeout(r, 400))
    setPayload(
      buildMerchantPaymentPayload({
        merchantId: displayWallet,
        merchantName,
        amount,
      }),
    )
    setGenerated(true)
    setGenerating(false)
  }

  const handleShare = async () => {
    if (!generated || !shareText) return
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${merchantName} — Web3 Pay`,
          text: shareText,
        })
        return
      } catch {
        /* user cancelled */
      }
    }
    try {
      await navigator.clipboard.writeText(shareText)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <FeaturePage
      title="Merchant QR"
      subtitle="Accept in-store payments with a dynamic merchant QR"
      footer={`Merchant Address · ${displayWallet.slice(0, 10)}...${displayWallet.slice(-8)}`}
    >
      <MerchantProfileCard
        name={merchantName}
        category={defaultMerchant.category}
        onNameChange={handleNameChange}
        className="mb-4"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={generated ? 'generated' : 'preview'}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
        >
          <MerchantQrDisplay
            value={payload}
            merchantName={merchantName.trim() || defaultMerchant.name}
            amount={amount}
            generated={generated}
            className="mb-4"
          />
        </motion.div>
      </AnimatePresence>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="mb-4">
        <AmountInput
          label="Payment amount"
          currency="USD"
          value={amount}
          onChange={handleAmountChange}
          placeholder="0.00"
        />
      </motion.div>

      <InfoBanner
        icon={Zap}
        description="Instant settlement"
        title="Payments route to your Web3 wallet with zero merchant fees"
        color="purple"
        className="mb-4"
      />

      <MerchantQrActions
        onGenerate={handleGenerate}
        onShare={handleShare}
        canGenerate={canGenerate}
        canShare={generated}
        generating={generating}
      />
    </FeaturePage>
  )
}
