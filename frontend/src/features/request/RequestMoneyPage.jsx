import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownLeft, MessageSquare, Phone } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  PaymentQrCard,
  RequestTipsCard,
  ShareRequestActions,
} from '@/components/request'
import { AmountInput } from '@/components/ui/AmountInput'
import { EmptyPlaceholder } from '@/components/ui/EmptyPlaceholder'
import { InputField } from '@/components/ui/InputField'
import { useAmountField } from '@/hooks/useAmountField'
import { useAuth } from '@/context/AuthContext'
import {
  buildPaymentRequestPayload,
  buildShareText,
} from '@/features/request/data/request'
import { fadeUp } from '@/lib/motion'

export function RequestMoneyPage() {
  const { user } = useAuth()
  const [phone, setPhone] = useState(() => {
    if (user?.phone) return user.phone.replace('+91', '')
    return ''
  })
  const { amount, onAmountChange, isValid } = useAmountField()
  const [note, setNote] = useState('')

  const payload = useMemo(() => {
    if (!isValid || !phone.trim()) return ''
    return buildPaymentRequestPayload({ phone, amount, note })
  }, [phone, amount, note, isValid])

  const shareText = useMemo(() => {
    if (!isValid || !phone.trim()) return ''
    return buildShareText({ phone, amount, note })
  }, [phone, amount, note, isValid])

  const ready = phone.trim().length >= 4 && isValid

  return (
    <FeaturePage
      title="Request Money"
      subtitle="Create a payment link & QR for anyone to pay you"
      footer="Funds settle to your Web3 wallet · Mock network"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
        className="space-y-4"
      >
        <InputField
          label="Your mobile number"
          icon={Phone}
          prefix="+91"
          type="tel"
          inputMode="tel"
          placeholder="98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <AmountInput
          label="Request amount"
          currency="USD"
          value={amount}
          onChange={onAmountChange}
          placeholder="0.00"
        />

        <InputField
          label="Note (optional)"
          icon={MessageSquare}
          placeholder="Dinner split, rent, etc."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </motion.div>

      <RequestTipsCard className="mt-4" />

      <AnimatePresence mode="wait">
        {ready ? (
          <motion.div
            key="qr-ready"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 space-y-5"
          >
            <PaymentQrCard value={payload} amount={amount} phone={phone} note={note} />
            <ShareRequestActions shareText={shareText} payload={payload} />
          </motion.div>
        ) : (
          <motion.div key="qr-placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5">
            <EmptyPlaceholder
              icon={ArrowDownLeft}
              title="Enter mobile & amount"
              description="Your payment QR will generate automatically"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </FeaturePage>
  )
}
