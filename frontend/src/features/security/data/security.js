import { KeyRound, Laptop, Smartphone, Tablet } from 'lucide-react'

export const securityScore = {
  value: 92,
  max: 100,
  label: 'Protected',
  description: 'Your account has strong security',
}

export const securityChecks = [
  { id: 'pin', label: 'App PIN', status: 'active' },
  { id: 'wallet', label: 'Wallet backup', status: 'active' },
  { id: 'email', label: 'Email verified', status: 'active' },
  { id: '2fa', label: '2FA authenticator', status: 'pending' },
]

export const linkedDevices = [
  {
    id: 'd1',
    name: 'iPhone 15 Pro',
    icon: Smartphone,
    os: 'iOS 18.2',
    location: 'Bengaluru, IN',
    lastActive: 'Active now',
    isCurrent: true,
  },
  {
    id: 'd2',
    name: 'MacBook Air',
    icon: Laptop,
    os: 'macOS Sonoma',
    location: 'Bengaluru, IN',
    lastActive: '2 hours ago',
    isCurrent: false,
  },
  {
    id: 'd3',
    name: 'iPad Pro',
    icon: Tablet,
    os: 'iPadOS 18',
    location: 'Mumbai, IN',
    lastActive: '3 days ago',
    isCurrent: false,
  },
]

export const activeSessions = [
  {
    id: 's1',
    device: 'Web3 Pay App',
    detail: 'iPhone 15 Pro · iOS',
    location: 'Bengaluru, IN',
    ip: '49.207.x.x',
    started: 'Active now',
    isCurrent: true,
  },
  {
    id: 's2',
    device: 'Chrome Browser',
    detail: 'Windows 11 · Desktop',
    location: 'Bengaluru, IN',
    ip: '103.52.x.x',
    started: '45 min ago',
    isCurrent: false,
  },
  {
    id: 's3',
    device: 'Safari',
    detail: 'macOS · MacBook Air',
    location: 'Bengaluru, IN',
    ip: '49.207.x.x',
    started: '2 hours ago',
    isCurrent: false,
  },
]

export const changePinAction = {
  id: 'change-pin',
  label: 'Change PIN',
  description: 'Update your 6-digit app passcode',
  icon: KeyRound,
}
