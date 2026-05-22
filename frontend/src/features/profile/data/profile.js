import {
  Bell,
  FileText,
  Fingerprint,
  Globe,
  HelpCircle,
  MessageCircle,
  Moon,
  Shield,
  Smartphone,
} from 'lucide-react'

export const defaultUser = {
  name: 'Arjun Mehta',
  email: 'arjun@web3pay.app',
  phone: '+91 98765 43210',
  tier: 'Pro',
  memberSince: '2024',
  avatarInitial: 'A',
  kycStatus: 'Verified',
}

export const connectedWallets = [
  {
    id: 'w1',
    name: 'Primary Wallet',
    address: '0x7f3a9b2e1c4d8f6a0e5b3c7d9f1a2e4b6c8d0f9f0b',
    network: 'Polygon',
    balance: '842.50',
    currency: 'Mock USD',
    isPrimary: true,
  },
  {
    id: 'w2',
    name: 'Savings Vault',
    address: '0x2b1c8d4e6f0a3b5c7d9e1f2a4b6c8d0e2f4a8b',
    network: 'Base',
    balance: '408.25',
    currency: 'Mock USD',
    isPrimary: false,
  },
]

export const paymentMethods = [
  {
    id: 'pm1',
    type: 'card',
    label: 'HDFC Debit',
    detail: '•••• 4821',
    expiry: '12/28',
    isDefault: true,
  },
  {
    id: 'pm2',
    type: 'upi',
    label: 'UPI',
    detail: 'arjun@okaxis',
    isDefault: false,
  },
  {
    id: 'pm3',
    type: 'bank',
    label: 'ICICI Savings',
    detail: '•••• 9034',
    isDefault: false,
  },
]

export const settingsMenu = [
  {
    id: 'security',
    label: 'Security & PIN',
    description: 'Biometrics, 2FA, passcode',
    icon: Shield,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Push, email, transaction alerts',
    icon: Bell,
  },
  {
    id: 'biometrics',
    label: 'Biometric login',
    description: 'Face ID & fingerprint',
    icon: Fingerprint,
  },
  {
    id: 'language',
    label: 'Language & region',
    description: 'English (India)',
    icon: Globe,
  },
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Dark mode (Neon)',
    icon: Moon,
  },
  {
    id: 'devices',
    label: 'Linked devices',
    description: '2 devices active',
    icon: Smartphone,
  },
]

export const supportMenu = [
  {
    id: 'help',
    label: 'Help Center',
    description: 'FAQs & guides',
    icon: HelpCircle,
  },
  {
    id: 'chat',
    label: 'Chat with support',
    description: '24/7 AI + human agents',
    icon: MessageCircle,
  },
  {
    id: 'terms',
    label: 'Terms & Privacy',
    description: 'Legal & compliance',
    icon: FileText,
  },
]

export function truncateAddress(address, start = 6, end = 4) {
  if (!address || address.length <= start + end) return address
  return `${address.slice(0, start)}...${address.slice(-end)}`
}
