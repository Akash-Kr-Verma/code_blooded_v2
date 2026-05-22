import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageSquare, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { FeaturePage } from '@/components/layout/FeaturePage'
import { AmountInput } from '@/components/ui/AmountInput'
import { InputField } from '@/components/ui/InputField'
import { CrossChainCard } from '@/features/send/CrossChainCard'
import { RecentContacts } from '@/features/send/RecentContacts'
import { recentSendContacts } from '@/features/send/data/recentContacts'
import { useAmountField } from '@/hooks/useAmountField'
import { usePaymentNavigation } from '@/hooks/usePaymentNavigation'
import { useAuth } from '@/context/AuthContext'
import { fadeUp } from '@/lib/motion'
import { apiFetch } from '@/lib/api'

export function SendMoneyPage() {
  const { state } = useLocation()
  const [phone, setPhone] = useState(() => {
    if (state?.prefillAddress) return state.prefillAddress
    if (state?.prefillPhone) return state.prefillPhone
    return ''
  })
  const { amount, onAmountChange, isValid } = useAmountField()
  const [note, setNote] = useState('')
  const [crossChain, setCrossChain] = useState(true)
  const [selectedContact, setSelectedContact] = useState(null)
  const { navigateToSuccess } = usePaymentNavigation()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleContactSelect = (contact) => {
    setSelectedContact(contact.id)
    setPhone(contact.phone.replace('+91', ''))
  }

  const handleProceed = async () => {
    if (!user?.wallet_address) {
      setErrorMsg('Wallet address synchronization required.')
      return
    }

    // Resolve recipient wallet address
    let recipientAddress = null
    const cleanPhone = phone.trim()

    if (cleanPhone.startsWith('0x') && cleanPhone.length === 42) {
      recipientAddress = cleanPhone
    } else {
      const contact = recentSendContacts.find(
        (c) =>
          c.id === selectedContact ||
          c.phone.replace(/[^0-9]/g, '').includes(cleanPhone.replace(/[^0-9]/g, ''))
      )
      if (contact) {
        recipientAddress = contact.address
      }
    }

    if (!recipientAddress) {
      setErrorMsg('Recipient must be a valid 0x wallet address or a registered contact phone number.')
      return
    }

    setLoading(true)
    setErrorMsg('')
    try {
      const response = await apiFetch('/api/transactions/gasless-transfer', {
        method: 'POST',
        body: JSON.stringify({
          recipient: recipientAddress,
          amount: amount
        })
      })
      const resultData = await response.json()

      if (!resultData.success) {
        throw new Error(resultData.error || 'Transaction failed.')
      }

      const contact = recentSendContacts.find((c) => c.id === selectedContact || c.address === recipientAddress)
      navigateToSuccess({
        amount,
        currency: 'USD',
        recipient: contact ? contact.name : `${recipientAddress.slice(0, 6)}...${recipientAddress.slice(-4)}`,
        network: 'Base Sepolia (Gas Sponsored via UGF)',
        txId: resultData.txHash,
        note: note || undefined,
        date: new Date().toISOString()
      })
    } catch (err) {
      console.error(err)
      setErrorMsg(err.message || 'Payment execution failed. Please check network/balances.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <FeaturePage
      title="Send Money"
      stickyAction={{
        label: loading ? 'Executing via UGF...' : 'Proceed',
        disabled: !phone || !isValid || loading,
        onClick: handleProceed,
        className: 'pt-4',
      }}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
        className="space-y-4"
      >
        <InputField
          label="Recipient (Mobile or Wallet Address)"
          icon={Phone}
          prefix={phone.trim().startsWith('0x') ? undefined : "+91"}
          type="text"
          placeholder="Enter phone number or 0x..."
          value={phone}
          onChange={(e) => {
            setSelectedContact(null)
            setPhone(e.target.value)
          }}
        />

        <AmountInput value={amount} onChange={onAmountChange} placeholder="0.00" />

        <InputField
          label="Note (optional)"
          icon={MessageSquare}
          placeholder="What's this for?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {errorMsg && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
            {errorMsg}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-4 space-y-4"
      >
        <CrossChainCard enabled={crossChain} onToggle={setCrossChain} />
        <RecentContacts selectedId={selectedContact} onSelect={handleContactSelect} />
      </motion.div>
    </FeaturePage>
  )
}
