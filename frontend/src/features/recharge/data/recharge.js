import { Smartphone, Tv, Zap, Wifi } from 'lucide-react'

export const categories = [
  { value: 'mobile', label: 'Mobile', icon: Smartphone },
  { value: 'dth', label: 'DTH', icon: Tv },
  { value: 'electricity', label: 'Electricity', icon: Zap },
  { value: 'broadband', label: 'Broadband', icon: Wifi },
]

export const operatorsByCategory = {
  mobile: [
    { id: 'jio', name: 'Jio', initial: 'J', color: 'blue' },
    { id: 'airtel', name: 'Airtel', initial: 'A', color: 'orange' },
    { id: 'vi', name: 'Vi', initial: 'V', color: 'purple' },
    { id: 'bsnl', name: 'BSNL', initial: 'B', color: 'green' },
  ],
  dth: [
    { id: 'tata-play', name: 'Tata Play', initial: 'T', color: 'orange' },
    { id: 'dish', name: 'Dish TV', initial: 'D', color: 'blue' },
    { id: 'airtel-dth', name: 'Airtel', initial: 'A', color: 'orange' },
    { id: 'sun', name: 'Sun Direct', initial: 'S', color: 'green' },
  ],
  electricity: [
    { id: 'bescom', name: 'BESCOM', initial: 'B', color: 'green' },
    { id: 'mseb', name: 'MSEB', initial: 'M', color: 'orange' },
    { id: 'tneb', name: 'TNEB', initial: 'T', color: 'blue' },
    { id: 'bses', name: 'BSES', initial: 'E', color: 'purple' },
  ],
  broadband: [
    { id: 'jio-fiber', name: 'JioFiber', initial: 'J', color: 'blue' },
    { id: 'airtel-x', name: 'Airtel X', initial: 'A', color: 'orange' },
    { id: 'act', name: 'ACT', initial: 'C', color: 'green' },
    { id: 'hathway', name: 'Hathway', initial: 'H', color: 'purple' },
  ],
}

export const amountPresets = [99, 149, 199, 299, 499, 799]

export const accountLabels = {
  mobile: { label: 'Mobile number', placeholder: '98765 43210', prefix: '+91', type: 'tel' },
  dth: { label: 'Subscriber ID', placeholder: 'Enter 10-digit ID', type: 'text' },
  electricity: { label: 'Consumer number', placeholder: 'Enter consumer no.', type: 'text' },
  broadband: { label: 'Account ID', placeholder: 'Enter account ID', type: 'text' },
}

export const recentRecharges = [
  {
    id: '1',
    category: 'mobile',
    operatorId: 'jio',
    operatorName: 'Jio',
    account: '98765 43210',
    amount: 299,
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    color: 'blue',
    initial: 'J',
  },
  {
    id: '2',
    category: 'electricity',
    operatorId: 'bescom',
    operatorName: 'BESCOM',
    account: '**** 4821',
    amount: 1499,
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    color: 'green',
    initial: 'B',
  },
  {
    id: '3',
    category: 'dth',
    operatorId: 'tata-play',
    operatorName: 'Tata Play',
    account: '**** 9012',
    amount: 499,
    date: new Date(Date.now() - 86400000 * 12).toISOString(),
    color: 'orange',
    initial: 'T',
  },
]

export function getDefaultOperator(category) {
  return operatorsByCategory[category]?.[0]?.id ?? null
}
