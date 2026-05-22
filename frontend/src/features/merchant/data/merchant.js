export const defaultMerchant = {
  id: 'merchant_nova_2847',
  name: 'Nova Coffee Co.',
  category: 'Food & Beverage',
}

export function buildMerchantPaymentPayload({ merchantId, merchantName, amount }) {
  const params = new URLSearchParams({
    merchant: merchantId,
    name: merchantName.trim(),
    amount: String(amount),
    currency: 'Mock USD',
  })
  return `web3pay://pay?${params.toString()}`
}

export function buildMerchantShareText({ merchantName, amount, payload }) {
  return [
    `☕ Pay ${merchantName} via Web3 Pay`,
    `Amount: ${amount} Mock USD`,
    '',
    'Scan the merchant QR or use this link:',
    payload,
  ].join('\n')
}
