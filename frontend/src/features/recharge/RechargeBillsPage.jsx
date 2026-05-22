import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarClock, Sparkles, Wallet } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import {
  CategoryTabs,
  OperatorSelect,
  AmountCardGrid,
  RecentRecharges,
} from '@/components/recharge'
import { InfoBanner } from '@/components/ui/InfoBanner'
import { LinkCard } from '@/components/ui/LinkCard'
import { InputField } from '@/components/ui/InputField'
import {
  accountLabels,
  amountPresets,
  categories,
  getDefaultOperator,
  operatorsByCategory,
  recentRecharges,
} from '@/features/recharge/data/recharge'
import { ROUTES } from '@/app/routes/paths'
import { usePaymentNavigation } from '@/hooks/usePaymentNavigation'
import { fadeUp } from '@/lib/motion'
import { apiFetch } from '@/lib/api'

export function RechargeBillsPage() {
  const navigate = useNavigate()
  const { navigateToSuccess } = usePaymentNavigation()
  const [category, setCategory] = useState('mobile')
  const [operatorId, setOperatorId] = useState(() => getDefaultOperator('mobile'))
  const [account, setAccount] = useState('')
  const [amount, setAmount] = useState(299)
  const [loading, setLoading] = useState(false)

  const operators = operatorsByCategory[category] ?? []
  const accountField = accountLabels[category]
  const selectedOperator = operators.find((op) => op.id === operatorId)

  const filteredRecent = useMemo(
    () => recentRecharges.filter((r) => r.category === category).slice(0, 3),
    [category],
  )

  const handleCategoryChange = (next) => {
    setCategory(next)
    setAccount('')
    setOperatorId(getDefaultOperator(next))
  }

  const handleRepeat = (item) => {
    setCategory(item.category)
    setOperatorId(item.operatorId)
    setAccount(item.account.replace(/\*/g, '').trim())
    setAmount(item.amount)
  }

  const canRecharge = Boolean(account.trim() && amount && operatorId)

  const handleRecharge = async () => {
    const label = categories.find((c) => c.value === category)?.label ?? 'Recharge'
    setLoading(true)
    try {
      const response = await apiFetch('/api/transactions/ugf-remote-send', {
        method: 'POST',
        body: JSON.stringify({
          amount_usd: amount
        })
      })
      const resultData = await response.json()
      if (resultData.status !== 'success') {
        throw new Error(resultData.message || 'Transaction failed.')
      }

      navigateToSuccess({
        amount: String(amount),
        currency: 'USD',
        recipient: `${selectedOperator?.name ?? 'Operator'} · ${account}`,
        network: 'Base Sepolia (Gas Sponsored via UGF)',
        txId: resultData.data.route_hash,
        note: `${label} recharge`,
      })
    } catch (err) {
      console.error(err)
      alert(err.message || 'Payment execution failed. Please check network/balances.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <FeaturePage
      title="Recharge & Bills"
      stickyAction={{
        label: loading ? 'Executing via UGF...' : `Recharge $${amount || '—'}`,
        icon: Sparkles,
        disabled: !canRecharge || loading,
        onClick: handleRecharge,
        footer: 'Secured on-chain · Receipt minted after payment',
        className: 'mt-4',
      }}
    >
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="mb-5">
        <CategoryTabs categories={categories} value={category} onChange={handleCategoryChange} />
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          <OperatorSelect operators={operators} value={operatorId} onChange={setOperatorId} />

          <InputField
            label={accountField.label}
            prefix={accountField.prefix}
            type={accountField.type}
            inputMode={accountField.type === 'tel' ? 'tel' : 'text'}
            placeholder={accountField.placeholder}
            value={account}
            onChange={(e) => setAccount(e.target.value)}
          />

          <AmountCardGrid amounts={amountPresets} value={amount} onChange={setAmount} />

          <InfoBanner
            icon={Wallet}
            title="Pay with Web3 wallet"
            description="Mock USD · Instant settlement"
            badge="0% fee"
            color="cyan"
          />

          <RecentRecharges
            items={filteredRecent.length ? filteredRecent : recentRecharges.slice(0, 2)}
            onRepeat={handleRepeat}
          />
        </motion.div>
      </AnimatePresence>

      <LinkCard
        icon={CalendarClock}
        title="Set up recurring payment"
        description="Auto-pay bills on your schedule"
        onClick={() => navigate(ROUTES.recurring)}
        className="mt-5"
      />
    </FeaturePage>
  )
}
