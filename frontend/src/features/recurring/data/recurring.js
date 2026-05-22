import {
  Building2,
  CreditCard,
  Home,
  Shield,
  Smartphone,
  Tv,
  Wifi,
  Zap,
} from 'lucide-react'

export const billServices = [
  { id: 'rent', name: 'Rent', icon: Home, color: 'purple' },
  { id: 'electricity', name: 'Electricity', icon: Zap, color: 'orange' },
  { id: 'mobile', name: 'Mobile', icon: Smartphone, color: 'blue' },
  { id: 'broadband', name: 'Broadband', icon: Wifi, color: 'cyan' },
  { id: 'dth', name: 'DTH', icon: Tv, color: 'green' },
  { id: 'insurance', name: 'Insurance', icon: Shield, color: 'purple' },
  { id: 'subscription', name: 'Subscriptions', icon: CreditCard, color: 'orange' },
  { id: 'loan', name: 'Loan EMI', icon: Building2, color: 'blue' },
]

export const frequencies = [
  { value: 'weekly', label: 'Weekly', description: 'Every 7 days' },
  { value: 'biweekly', label: 'Bi-weekly', description: 'Every 14 days' },
  { value: 'monthly', label: 'Monthly', description: 'Once per month' },
  { value: 'quarterly', label: 'Quarterly', description: 'Every 3 months' },
  { value: 'yearly', label: 'Yearly', description: 'Once per year' },
]

export function getFrequencyByValue(value) {
  return frequencies.find((f) => f.value === value) ?? frequencies[2]
}

export function getServiceById(id) {
  return billServices.find((s) => s.id === id) ?? billServices[0]
}

export function getNextPaymentLabel(frequencyValue) {
  const now = new Date()
  const labels = {
    weekly: 7,
    biweekly: 14,
    monthly: 30,
    quarterly: 90,
    yearly: 365,
  }
  const days = labels[frequencyValue] ?? 30
  const next = new Date(now.getTime() + days * 86400000)
  return next.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
