export const defaultReceipt = {
  tokenId: '#WP-2847',
  title: 'Payment Receipt',
  subtitle: 'Cross-chain transfer proof',
  amount: '250.00',
  currency: 'Mock USD',
  recipient: 'Priya Sharma',
  sender: 'You',
  date: new Date().toISOString(),
  network: 'Polygon',
  txHash: '0x7f3a9b2e1c4d8f6a0e5b3c7d9f1a2e4b6c8d0f2a1b3c5d7e9f0',
  explorerUrl: 'https://polygonscan.com/tx/0x7f3a9b2e1c4d8f6a0e5b3c7d9f1a2e4b6c8d0f2',
  status: 'Minted',
}

export function formatReceiptDate(date) {
  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function truncateHash(hash, start = 8, end = 6) {
  if (!hash || hash.length <= start + end) return hash
  return `${hash.slice(0, start)}...${hash.slice(-end)}`
}

export function mapStateToReceipt(state = {}) {
  const txHash = state.txHash ?? state.txId ?? defaultReceipt.txHash
  const networkName = (state.network || defaultReceipt.network).toLowerCase()
  const isBase = networkName.includes('base')
  
  const explorerUrl =
    state.explorerUrl ??
    (txHash?.startsWith('0x')
      ? (isBase ? `https://sepolia.basescan.org/tx/${txHash}` : `https://polygonscan.com/tx/${txHash}`)
      : defaultReceipt.explorerUrl)

  return {
    ...defaultReceipt,
    ...state,
    txHash,
    explorerUrl,
    amount: state.amount ?? defaultReceipt.amount,
    currency: state.currency ?? defaultReceipt.currency,
    recipient: state.recipient ?? defaultReceipt.recipient,
    date: state.date ?? defaultReceipt.date,
    network: state.network ?? defaultReceipt.network,
  }
}
