import { Hexagon, Layers, Link2, Zap } from 'lucide-react'

export const networks = [
  {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    fee: '~$0.02',
    eta: '< 1 min',
    color: 'purple',
    initials: 'Po',
    icon: Hexagon,
  },
  {
    id: 'base',
    name: 'Base',
    symbol: 'ETH',
    fee: '~$0.01',
    eta: '< 1 min',
    color: 'blue',
    initials: 'Ba',
    icon: Layers,
  },
  {
    id: 'arbitrum',
    name: 'Arbitrum',
    symbol: 'ARB',
    fee: '~$0.05',
    eta: '< 2 min',
    color: 'cyan',
    initials: 'Ar',
    icon: Zap,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    fee: '~$2.50',
    eta: '2–5 min',
    color: 'slate',
    initials: 'Et',
    icon: Link2,
  },
]

export const fundPresets = [50, 100, 250, 500, 1000]

export function getNetworkById(id) {
  return networks.find((n) => n.id === id) ?? networks[0]
}
