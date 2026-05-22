import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRightLeft } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  ChainPicker,
  SwapChainsButton,
  TransferBridgeCard,
  TransferEstimateCard,
} from '@/components/cross-chain'
import { AmountInput } from '@/components/ui/AmountInput'
import { useAmountField } from '@/hooks/useAmountField'
import { usePaymentNavigation } from '@/hooks/usePaymentNavigation'
import {
  chains,
  estimateTransfer,
  getChainById,
} from '@/features/cross-chain/data/transfer'
import { fadeUp } from '@/lib/motion'

export function CrossChainTransferPage() {
  const [sourceId, setSourceId] = useState('base')
  const [destId, setDestId] = useState('polygon')
  const { amount, onAmountChange, isValid } = useAmountField()
  const { navigateToSuccess } = usePaymentNavigation()

  const source = useMemo(() => getChainById(sourceId), [sourceId])
  const destination = useMemo(() => getChainById(destId), [destId])
  const estimate = useMemo(
    () => estimateTransfer(sourceId, destId),
    [sourceId, destId],
  )

  const handleSwap = () => {
    setSourceId(destId)
    setDestId(sourceId)
  }

  const handleTransfer = () => {
    navigateToSuccess({
      amount,
      recipient: 'Cross-chain transfer',
      network: `${source.name} → ${destination.name}`,
      note: `Bridge: ${estimate.bridge}`,
    })
  }

  return (
    <FeaturePage
      title="Cross-Chain"
      subtitle="Seamless multi-chain payments in seconds"
      footer="Secured by Web3 Pay bridge · Non-custodial routing"
      stickyAction={{
        label: 'Transfer across chains',
        icon: ArrowRightLeft,
        disabled: !estimate.valid || !isValid,
        onClick: handleTransfer,
      }}
    >
      <TransferBridgeCard source={source} destination={destination} estimate={estimate} />

      <ChainPicker
        label="Source chain"
        chains={chains}
        value={sourceId}
        onChange={setSourceId}
        disabledId={destId}
        layoutId="cross-chain-source"
        className="mb-1"
      />

      <SwapChainsButton onClick={handleSwap} />

      <ChainPicker
        label="Destination chain"
        chains={chains}
        value={destId}
        onChange={setDestId}
        disabledId={sourceId}
        layoutId="cross-chain-dest"
        className="mb-4"
      />

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="mb-4">
        <AmountInput
          label="Transfer amount"
          currency="USD"
          value={amount}
          onChange={onAmountChange}
          placeholder="0.00"
        />
      </motion.div>

      <TransferEstimateCard
        estimate={estimate}
        source={source}
        destination={destination}
        amount={amount}
        className="mb-2"
      />
    </FeaturePage>
  )
}
