export function createTxId() {
  return `0x${crypto.randomUUID().replace(/-/g, '').slice(0, 40)}`
}

export function buildPaymentSuccessState({
  amount,
  currency = 'Mock USD',
  recipient,
  network = 'Polygon',
  note,
}) {
  return {
    amount: String(amount),
    currency,
    recipient,
    date: new Date().toISOString(),
    txId: createTxId(),
    network,
    ...(note ? { note } : {}),
  }
}
