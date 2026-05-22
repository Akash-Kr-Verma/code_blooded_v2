import { networks } from '@/features/add-funds/data/networks'

export const chains = networks

export function getChainById(id) {
  return chains.find((c) => c.id === id) ?? chains[0]
}

const routeEstimates = {
  'base-polygon': { eta: '~45 sec', fee: '~$0.06', bridge: 'Web3 Pay Bridge' },
  'polygon-base': { eta: '~45 sec', fee: '~$0.06', bridge: 'Web3 Pay Bridge' },
  'base-arbitrum': { eta: '~50 sec', fee: '~$0.07', bridge: 'LayerZero Mock' },
  'arbitrum-base': { eta: '~50 sec', fee: '~$0.07', bridge: 'LayerZero Mock' },
  'polygon-arbitrum': { eta: '~55 sec', fee: '~$0.08', bridge: 'Web3 Pay Bridge' },
  'arbitrum-polygon': { eta: '~55 sec', fee: '~$0.08', bridge: 'Web3 Pay Bridge' },
  'ethereum-polygon': { eta: '2–4 min', fee: '~$1.20', bridge: 'Canonical Bridge' },
  'polygon-ethereum': { eta: '2–4 min', fee: '~$1.20', bridge: 'Canonical Bridge' },
  'ethereum-base': { eta: '1–3 min', fee: '~$0.90', bridge: 'Canonical Bridge' },
  'base-ethereum': { eta: '1–3 min', fee: '~$0.90', bridge: 'Canonical Bridge' },
}

const defaultEstimate = { eta: '~90 sec', fee: '~$0.10', bridge: 'Web3 Pay Bridge' }

export function estimateTransfer(sourceId, destId) {
  if (sourceId === destId) {
    return {
      eta: '—',
      fee: '—',
      bridge: 'Select different chains',
      valid: false,
    }
  }
  const key = `${sourceId}-${destId}`
  const estimate = routeEstimates[key] ?? defaultEstimate
  return { ...estimate, valid: true }
}
