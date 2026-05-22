import { useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  FundPresetGrid,
  FundSummaryCard,
  NetworkSelector,
} from '@/components/add-funds'
import { AmountInput } from '@/components/ui/AmountInput'
import { useAmountField } from '@/hooks/useAmountField'
import { usePaymentNavigation } from '@/hooks/usePaymentNavigation'
import { useAuth } from '@/context/AuthContext'
import {
  fundPresets,
  getNetworkById,
  networks,
} from '@/features/add-funds/data/networks'
import { fadeUp } from '@/lib/motion'
import { motion } from 'framer-motion'
import { apiFetch } from '@/lib/api'

export function AddFundsPage() {
  const { user } = useAuth()
  const [networkId, setNetworkId] = useState(networks[0].id)
  const { amount, setAmount, onAmountChange, isValid } = useAmountField()
  const { navigateToSuccess } = usePaymentNavigation()
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const network = useMemo(() => getNetworkById(networkId), [networkId])

  const handleContinue = async () => {
    if (!user?.wallet_address) {
      setErrorMsg('Wallet address synchronization required.')
      return
    }

    setLoading(true)
    setErrorMsg('')
    try {
      const response = await apiFetch('/api/transactions/gasless-transfer', {
        method: 'POST',
        body: JSON.stringify({
          recipient: user.wallet_address,
          amount: amount
        })
      })
      const resultData = await response.json()

      if (!resultData.success) {
        throw new Error(resultData.error || 'Faucet claim failed.')
      }

      navigateToSuccess({
        amount,
        currency: 'USD',
        recipient: 'Your Wallet Address',
        network: 'Base Sepolia (Gas Sponsored via UGF)',
        txId: resultData.txHash,
        note: 'Add funds deposit (Faucet Claim)',
        date: new Date().toISOString()
      })
    } catch (err) {
      console.error(err)
      setErrorMsg(err.message || 'Faucet distribution failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <FeaturePage
      title="Add Funds"
      subtitle="Top up your wallet with testnet USD"
      footer="Funds are credited after on-chain confirmation"
      stickyAction={{
        label: loading ? 'Claiming Faucet USD...' : 'Claim Faucet Drop',
        icon: Sparkles,
        disabled: !isValid || loading,
        onClick: handleContinue,
      }}
    >
      <NetworkSelector
        networks={networks}
        value={networkId}
        onChange={setNetworkId}
        className="mb-5"
      />

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="mb-4">
        <AmountInput
          label="Deposit amount"
          currency="USD"
          value={amount}
          onChange={onAmountChange}
          placeholder="0.00"
        />
      </motion.div>

      <FundPresetGrid amounts={fundPresets} value={amount} onChange={setAmount} className="mb-4" />

      <FundSummaryCard network={network} amount={amount} className="mb-2" />

      {errorMsg && (
        <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
          {errorMsg}
        </div>
      )}
    </FeaturePage>
  )
}
