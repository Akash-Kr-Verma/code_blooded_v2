import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '@/app/routes/paths'
import { useMotion } from '@/hooks/useMotion'
import { useAuth } from '@/context/AuthContext'
import { api } from '@/lib/api'
import { DashboardHeader } from '@/features/dashboard/DashboardHeader'
import { BalanceCard } from '@/features/dashboard/BalanceCard'
import { QuickActionsGrid } from '@/features/dashboard/QuickActionsGrid'
import { PromoBanner } from '@/features/dashboard/PromoBanner'

export function DashboardPage() {
  const navigate = useNavigate()
  const { pageTransition } = useMotion()
  const { user } = useAuth()
  const [balanceUsd, setBalanceUsd] = useState('0.00')
  const [loading, setLoading] = useState(false)

  const firstName = user?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'User'

  useEffect(() => {
    if (!user?.wallet_address) return

    let active = true
    const fetchBalance = async () => {
      setLoading(true)
      try {
        const res = await api.getBalances(user.wallet_address)
        if (res.status === 'success' && active) {
          let totalUsd = 0
          const balancePromises = Object.entries(res.balances).map(async ([key, info]) => {
            const rawBalance = parseFloat(info.balance)
            if (isNaN(rawBalance) || rawBalance <= 0) return

            try {
              const rateRes = await fetch(`/api/utils/convert-price?crypto_ticker=${info.ticker}&fiat_currency=USD&amount=${rawBalance}&direction=crypto_to_fiat`)
              const rateData = await rateRes.json()
              if (rateData.status === 'success') {
                totalUsd += rateData.output.amount
              } else {
                const fallbackRates = { ETH: 3000, POL: 0.50, MATIC: 0.50 }
                const rate = fallbackRates[info.ticker.toUpperCase()] || 0
                totalUsd += rawBalance * rate
              }
            } catch {
              const fallbackRates = { ETH: 3000, POL: 0.50, MATIC: 0.50 }
              const rate = fallbackRates[info.ticker.toUpperCase()] || 0
              totalUsd += rawBalance * rate
            }
          })

          await Promise.all(balancePromises)
          if (active) {
            setBalanceUsd(totalUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
          }
        }
      } catch (err) {
        console.error('Error fetching balance:', err)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchBalance()
    return () => { active = false }
  }, [user?.wallet_address])

  return (
    <motion.div {...pageTransition} className="flex min-h-0 flex-1 flex-col">
      <DashboardHeader name={firstName} />
      <BalanceCard balance={balanceUsd} currency="USD" />
      <QuickActionsGrid />
      <PromoBanner />
    </motion.div>
  )
}
