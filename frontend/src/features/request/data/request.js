export function buildPaymentRequestPayload({ phone, amount, note }) {
  const normalizedPhone = phone.replace(/\D/g, '')
  const params = new URLSearchParams({
    phone: `+91${normalizedPhone}`,
    amount: String(amount),
    currency: 'Mock USD',
  })
  if (note?.trim()) params.set('note', note.trim())
  return `web3pay://request?${params.toString()}`
}

export function buildShareText({ phone, amount, currency = 'Mock USD', note }) {
  const lines = [
    `💸 Payment request via Web3 Pay`,
    `Amount: ${amount} ${currency}`,
    `Pay to: +91 ${phone}`,
  ]
  if (note?.trim()) lines.push(`Note: ${note.trim()}`)
  lines.push('Scan the QR or open the link to pay instantly.')
  return lines.join('\n')
}
