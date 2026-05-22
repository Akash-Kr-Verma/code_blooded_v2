import {
  Coffee,
  Receipt,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Utensils,
  Zap,
} from 'lucide-react'

export const weeklySpending = [
  { day: 'Mon', amount: 142 },
  { day: 'Tue', amount: 98 },
  { day: 'Wed', amount: 186 },
  { day: 'Thu', amount: 124 },
  { day: 'Fri', amount: 210 },
  { day: 'Sat', amount: 168 },
  { day: 'Sun', amount: 95 },
]

export const categories = [
  {
    id: 'bills',
    name: 'Bills & Utilities',
    amount: 420.5,
    percent: 32,
    color: 'purple',
    icon: Zap,
  },
  {
    id: 'shopping',
    name: 'Shopping',
    amount: 318.2,
    percent: 24,
    color: 'blue',
    icon: ShoppingBag,
  },
  {
    id: 'food',
    name: 'Food & Dining',
    amount: 264.8,
    percent: 20,
    color: 'orange',
    icon: Utensils,
  },
  {
    id: 'mobile',
    name: 'Recharge',
    amount: 198,
    percent: 15,
    color: 'cyan',
    icon: Smartphone,
  },
  {
    id: 'other',
    name: 'Other',
    amount: 118.5,
    percent: 9,
    color: 'green',
    icon: Coffee,
  },
]

export const monthlySpending = {
  total: 1842.5,
  currency: 'Mock USD',
  previousTotal: 1620,
  changePercent: 13.7,
  monthLabel: 'May 2026',
  budget: 2200,
}

export const statWidgets = [
  {
    id: 'daily',
    label: 'Avg daily spend',
    value: '$61.42',
    trend: '+8.2%',
    positive: false,
    icon: TrendingUp,
  },
  {
    id: 'txns',
    label: 'Transactions',
    value: '47',
    trend: '+12',
    positive: true,
    icon: Receipt,
  },
]

export function getMaxWeeklyAmount(data = weeklySpending) {
  return Math.max(...data.map((d) => d.amount), 1)
}
