import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FeaturePage } from '@/components/layout/FeaturePage'
import { FilterTabs } from '@/components/ui/FilterTabs'
import {
  AnalyticsStatGrid,
  CategoryBreakdown,
  MonthlySpendingCard,
  SpendingChart,
} from '@/components/analytics'
import { useAuth } from '@/context/AuthContext'
import { api } from '@/lib/api'
import { fadeUp } from '@/lib/motion'
import {
  TrendingUp,
  Receipt,
  Zap,
  ShoppingBag,
  Utensils,
  Smartphone,
  Coffee,
} from 'lucide-react'

const periodOptions = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

export function AnalyticsPage() {
  const { user } = useAuth()
  const [period, setPeriod] = useState('month')
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.wallet_address) return

    let active = true
    const fetchHistory = async () => {
      try {
        const res = await api.getHistory(user.wallet_address)
        if (res.status === 'success' && active) {
          setTransactions(res.data)
        }
      } catch (err) {
        console.error('Error fetching analytics history:', err)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchHistory()
    return () => { active = false }
  }, [user?.wallet_address])

  // Filter only outgoing (sent) transactions
  const sentTxns = useMemo(() => {
    if (!user?.wallet_address) return []
    return transactions.filter(
      (tx) => tx.from_address.toLowerCase() === user.wallet_address.toLowerCase()
    )
  }, [transactions, user?.wallet_address])

  // Compute monthly spending metrics
  const monthlySpending = useMemo(() => {
    const total = sentTxns.reduce((sum, tx) => sum + parseFloat(tx.amount || 0), 0)
    
    // Format month label
    const date = new Date()
    const monthLabel = date.toLocaleString('en-US', { month: 'short', year: 'numeric' })

    return {
      total,
      currency: 'USD',
      previousTotal: 0,
      changePercent: total > 0 ? 100 : 0,
      monthLabel,
      budget: 1000,
    }
  }, [sentTxns])

  // Compute stat widgets (average daily spend & txn counts)
  const statWidgets = useMemo(() => {
    const total = monthlySpending.total
    const avgDaily = total > 0 ? (total / 30).toFixed(2) : '0.00'

    return [
      {
        id: 'daily',
        label: 'Avg daily spend',
        value: `$${avgDaily}`,
        trend: total > 0 ? '+100%' : '0%',
        positive: true,
        icon: TrendingUp,
      },
      {
        id: 'txns',
        label: 'Transactions',
        value: String(sentTxns.length),
        trend: `+${sentTxns.length}`,
        positive: true,
        icon: Receipt,
      },
    ]
  }, [monthlySpending.total, sentTxns])

  // Compute weekly spending (Mon-Sun distribution)
  const weeklySpending = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const daySums = { Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0 }

    // Aggregate txns by day of week
    sentTxns.forEach((tx) => {
      const txDate = new Date(tx.created_at || new Date())
      const dayName = days[txDate.getDay()]
      daySums[dayName] += parseFloat(tx.amount || 0)
    })

    // Return in standard Mon-Sun order for the chart
    const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return order.map((day) => ({
      day,
      amount: daySums[day],
    }))
  }, [sentTxns])

  // Compute dynamic category breakdown
  const categoryBreakdown = useMemo(() => {
    const sums = { bills: 0, shopping: 0, food: 0, mobile: 0, other: 0 }
    
    sentTxns.forEach((tx) => {
      const amt = parseFloat(tx.amount || 0)
      const note = (tx.note || '').toLowerCase()
      const recipient = (tx.to_address || '').toLowerCase()

      if (note.includes('recharge') || note.includes('mobile')) {
        sums.mobile += amt
      } else if (note.includes('bill') || note.includes('electricity') || note.includes('utility')) {
        sums.bills += amt
      } else if (note.includes('food') || note.includes('dining') || note.includes('restaurant')) {
        sums.food += amt
      } else if (note.includes('shopping') || note.includes('purchase')) {
        sums.shopping += amt
      } else {
        sums.other += amt
      }
    })

    const total = monthlySpending.total || 1
    
    return [
      {
        id: 'bills',
        name: 'Bills & Utilities',
        amount: sums.bills,
        percent: Math.round((sums.bills / total) * 100),
        color: 'purple',
        icon: Zap,
      },
      {
        id: 'shopping',
        name: 'Shopping',
        amount: sums.shopping,
        percent: Math.round((sums.shopping / total) * 100),
        color: 'blue',
        icon: ShoppingBag,
      },
      {
        id: 'food',
        name: 'Food & Dining',
        amount: sums.food,
        percent: Math.round((sums.food / total) * 100),
        color: 'orange',
        icon: Utensils,
      },
      {
        id: 'mobile',
        name: 'Recharge',
        amount: sums.mobile,
        percent: Math.round((sums.mobile / total) * 100),
        color: 'cyan',
        icon: Smartphone,
      },
      {
        id: 'other',
        name: 'Other',
        amount: sums.other,
        percent: Math.round((sums.other / total) * 100),
        color: 'green',
        icon: Coffee,
      },
    ].filter((cat) => cat.amount > 0 || total === 1) // Keep default display if empty
  }, [sentTxns, monthlySpending.total])

  return (
    <FeaturePage
      title="Analytics"
      subtitle="Spending insights & trends"
      headerClassName="mb-1"
      footer="On-chain verified · Updated in real time"
    >
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="mb-4">
        <FilterTabs
          options={periodOptions}
          value={period}
          onChange={setPeriod}
          layoutId="analytics-period"
        />
      </motion.div>

      {loading ? (
        <div className="surface-card py-12 text-center">
          <p className="text-sm text-muted animate-pulse">Loading verified spending logs...</p>
        </div>
      ) : (
        <>
          <MonthlySpendingCard data={monthlySpending} />
          <AnalyticsStatGrid widgets={statWidgets} />
          <SpendingChart data={weeklySpending} className="mb-4" />
          <CategoryBreakdown categories={categoryBreakdown} />
        </>
      )}
    </FeaturePage>
  )
}
