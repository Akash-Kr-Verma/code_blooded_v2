import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BarChart3, Search } from 'lucide-react'
import { FilterTabs } from '@/components/ui/FilterTabs'
import { IconButton } from '@/components/ui/IconButton'
import { PageHeading } from '@/components/ui/PageHeading'
import { TransactionList } from '@/features/history/TransactionList'
import { useAuth } from '@/context/AuthContext'
import { api } from '@/lib/api'
import {
  filterOptions,
  groupByDate,
} from '@/features/history/data/transactions'
import { ROUTES } from '@/app/routes/paths'
import { useMotion } from '@/hooks/useMotion'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function HistoryPage() {
  const navigate = useNavigate()
  const { pageTransition } = useMotion()
  const { user } = useAuth()
  const [filter, setFilter] = useState('all')
  const [historyList, setHistoryList] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user?.wallet_address) return

    let active = true
    const fetchHistory = async () => {
      setLoading(true)
      try {
        const res = await api.getHistory(user.wallet_address)
        if (res.status === 'success' && active) {
          const mapped = res.data.map((tx) => {
            const isSent = tx.from_address.toLowerCase() === user.wallet_address.toLowerCase()
            const amt = parseFloat(tx.amount)
            const cleanAmt = isSent ? -amt : amt
            
            let title = ''
            if (isSent) {
              title = tx.to_address.toLowerCase() === '0x71c7656ec7ab88b098defb751b7401b5f6d8976f'
                ? 'UGF Donation Sent'
                : `Sent to ${tx.to_address.slice(0, 6)}...${tx.to_address.slice(-4)}`
            } else {
              title = `Received from ${tx.from_address.slice(0, 6)}...${tx.from_address.slice(-4)}`
            }

            return {
              id: tx.id.toString(),
              type: isSent ? 'sent' : 'received',
              title,
              subtitle: `${tx.network.replace('_', ' ').toUpperCase()} · Transaction`,
              amount: cleanAmt,
              currency: tx.token_symbol,
              network: tx.network.replace('_', ' '),
              status: tx.status.toLowerCase(),
              date: tx.created_at || new Date().toISOString()
            }
          })
          setHistoryList(mapped)
        }
      } catch (err) {
        console.error('Error fetching history:', err)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchHistory()
    return () => { active = false }
  }, [user?.wallet_address])

  const filtered = useMemo(() => {
    if (filter === 'all') return historyList
    return historyList.filter((tx) => tx.type === filter)
  }, [filter, historyList])

  const groups = useMemo(() => groupByDate(filtered), [filtered])

  return (
    <motion.div {...pageTransition} className="flex min-h-0 flex-1 flex-col pb-1">
      <PageHeading
        title="History"
        description={`${filtered.length} transaction${filtered.length !== 1 ? 's' : ''}`}
        action={
          <>
            <IconButton label="Spending analytics" onClick={() => navigate(ROUTES.analytics)}>
              <BarChart3 className="size-5" strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Search transactions">
              <Search className="size-5" strokeWidth={1.75} />
            </IconButton>
          </>
        }
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
        className="mb-5"
      >
        <FilterTabs options={filterOptions} value={filter} onChange={setFilter} />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="min-h-0 flex-1"
      >
        {loading ? (
          <div className="surface-card py-12 text-center">
            <p className="text-sm text-muted animate-pulse">Loading transaction logs...</p>
          </div>
        ) : groups.length > 0 ? (
          <TransactionList groups={groups} />
        ) : (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="surface-card py-12 text-center"
          >
            <p className="text-sm text-muted">No transactions in this category</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}
