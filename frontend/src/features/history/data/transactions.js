const now = Date.now()
const hour = 60 * 60 * 1000
const day = 24 * hour

export const transactions = [
  {
    id: '1',
    type: 'sent',
    title: 'Sent to Priya Sharma',
    subtitle: 'UPI · Mobile payment',
    amount: -250,
    currency: 'USD',
    network: 'Polygon',
    status: 'completed',
    date: new Date(now - 2 * hour).toISOString(),
  },
  {
    id: '2',
    type: 'received',
    title: 'Received from Rahul K.',
    subtitle: 'Wallet transfer',
    amount: 1200,
    currency: 'USD',
    network: 'Base Sepolia',
    status: 'completed',
    date: new Date(now - 5 * hour).toISOString(),
  },
  {
    id: '3',
    type: 'bills',
    title: 'Electricity Bill',
    subtitle: 'BESCOM · Auto-pay',
    amount: -89.5,
    currency: 'USD',
    network: 'Polygon',
    status: 'completed',
    date: new Date(now - 8 * hour).toISOString(),
  },
  {
    id: '4',
    type: 'sent',
    title: 'Sent to Maya Patel',
    subtitle: 'Cross-chain payment',
    amount: -500,
    currency: 'USD',
    network: 'Arbitrum',
    status: 'pending',
    date: new Date(now - 1 * day).toISOString(),
  },
  {
    id: '5',
    type: 'received',
    title: 'Cashback Reward',
    subtitle: 'Recharge promo 5%',
    amount: 12.5,
    currency: 'USD',
    network: 'Base Sepolia',
    status: 'completed',
    date: new Date(now - 1 * day - 3 * hour).toISOString(),
  },
  {
    id: '6',
    type: 'bills',
    title: 'Netflix Subscription',
    subtitle: 'Entertainment',
    amount: -15.99,
    currency: 'USD',
    network: 'Ethereum',
    status: 'completed',
    date: new Date(now - 2 * day).toISOString(),
  },
  {
    id: '7',
    type: 'sent',
    title: 'Sent to Alex Chen',
    subtitle: 'NFT marketplace',
    amount: -75,
    currency: 'USD',
    network: 'Polygon',
    status: 'failed',
    date: new Date(now - 3 * day).toISOString(),
  },
  {
    id: '8',
    type: 'bills',
    title: 'Mobile Recharge',
    subtitle: 'Jio · Prepaid',
    amount: -29,
    currency: 'USD',
    network: 'Base Sepolia',
    status: 'completed',
    date: new Date(now - 4 * day).toISOString(),
  },
]

export const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'sent', label: 'Sent' },
  { value: 'received', label: 'Received' },
  { value: 'bills', label: 'Bills' },
]

export function groupByDate(items) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const groups = { Today: [], Yesterday: [], Earlier: [] }

  for (const tx of items) {
    const d = new Date(tx.date)
    d.setHours(0, 0, 0, 0)
    if (d.getTime() === today.getTime()) groups.Today.push(tx)
    else if (d.getTime() === yesterday.getTime()) groups.Yesterday.push(tx)
    else groups.Earlier.push(tx)
  }

  return Object.entries(groups).filter(([, list]) => list.length > 0)
}
