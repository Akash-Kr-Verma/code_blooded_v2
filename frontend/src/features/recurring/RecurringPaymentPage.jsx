import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  FrequencySelect,
  RecurringSummaryCard,
  RecurringToggleCard,
  ServiceSelector,
} from '@/components/recurring'
import { AmountInput } from '@/components/ui/AmountInput'
import { EmptyPlaceholder } from '@/components/ui/EmptyPlaceholder'
import { useAmountField } from '@/hooks/useAmountField'
import { usePaymentNavigation } from '@/hooks/usePaymentNavigation'
import {
  billServices,
  frequencies,
  getFrequencyByValue,
  getNextPaymentLabel,
  getServiceById,
} from '@/features/recurring/data/recurring'
import { fadeUp } from '@/lib/motion'

export function RecurringPaymentPage() {
  const [enabled, setEnabled] = useState(true)
  const [serviceId, setServiceId] = useState('rent')
  const { amount, onAmountChange, isValid } = useAmountField()
  const [frequency, setFrequency] = useState('monthly')
  const { navigateToSuccess } = usePaymentNavigation()

  const service = useMemo(() => getServiceById(serviceId), [serviceId])
  const frequencyOption = useMemo(() => getFrequencyByValue(frequency), [frequency])
  const nextPayment = useMemo(() => getNextPaymentLabel(frequency), [frequency])

  const handleSave = () => {
    navigateToSuccess({
      amount,
      recipient: `${service.name} · Recurring`,
      note: `${frequencyOption.label} auto-pay · Next: ${nextPayment}`,
    })
  }

  return (
    <FeaturePage
      title="Recurring Payment"
      subtitle="Set up on-chain auto-pay for bills & subscriptions"
      footer={enabled ? 'Cancel anytime · Secured by smart contract escrow' : undefined}
      stickyAction={
        enabled
          ? {
              label: 'Save schedule',
              icon: Sparkles,
              disabled: !isValid,
              onClick: handleSave,
            }
          : undefined
      }
    >
      <RecurringToggleCard enabled={enabled} onToggle={setEnabled} className="mb-4" />

      <AnimatePresence mode="wait">
        {enabled ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <ServiceSelector services={billServices} value={serviceId} onChange={setServiceId} />

            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
              <AmountInput
                label="Payment amount"
                currency="USD"
                value={amount}
                onChange={onAmountChange}
                placeholder="0.00"
              />
            </motion.div>

            <FrequencySelect options={frequencies} value={frequency} onChange={setFrequency} />

            <RecurringSummaryCard
              service={service}
              amount={amount}
              frequency={frequencyOption}
              nextPayment={nextPayment}
            />
          </motion.div>
        ) : (
          <motion.div key="disabled" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <EmptyPlaceholder
              title="Recurring payments are off"
              description="Toggle on to schedule automatic Web3 bill payments"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </FeaturePage>
  )
}
