export const AI_AGENT = {
  name: 'Nova',
  title: 'Web3 Agent',
  tagline: 'Powered by on-chain intelligence',
}

export function createMessage(role, content, timestamp) {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: timestamp ?? formatTime(),
  }
}

export function formatTime(date = new Date()) {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const initialMessages = [
  createMessage(
    'assistant',
    "Hi! I'm Nova, your Web3 Pay AI assistant. I can help you send money, check balances, explain cross-chain payments, and more.",
    '10:24 AM',
  ),
  createMessage(
    'assistant',
    'Would you like me to guide you through your first cross-chain transfer?',
    '10:24 AM',
  ),
]

export const quickSuggestions = [
  { id: 'guide', label: 'Yes, guide me' },
  { id: 'balance', label: 'Check my balance' },
  { id: 'send', label: 'Send money' },
  { id: 'crosschain', label: 'Explain cross-chain' },
]

const aiResponses = {
  guide:
    "Great! Open Send Money, enable Cross-chain Payment, and pick your source chain (Base Sepolia) and destination (Polygon). I'll walk you through each step.",
  balance:
    'Your total balance is 1,250.75 Mock USD across Base Sepolia and Polygon. Would you like a breakdown by network?',
  send:
    'Tap Send on your dashboard or say a contact name and amount — e.g. "Send 50 to Priya". I can open the send screen for you.',
  crosschain:
    'Cross-chain payments move assets between blockchains via secure bridges. Web3 Pay routes through audited protocols for the best rates and lowest fees.',
  default:
    "I'm processing that on-chain. For now, try a quick suggestion below or ask about sends, balances, or NFT receipts.",
}

const labelToKey = Object.fromEntries(
  quickSuggestions.map((s) => [s.label.toLowerCase(), s.id]),
)

export function getAiReply(input) {
  const normalized = input.toLowerCase().trim()
  const key = labelToKey[normalized] ?? findPartialKey(normalized)
  return aiResponses[key] ?? aiResponses.default
}

function findPartialKey(input) {
  if (input.includes('balance')) return 'balance'
  if (input.includes('send') || input.includes('transfer')) return 'send'
  if (input.includes('cross') || input.includes('chain')) return 'crosschain'
  if (input.includes('guide') || input.includes('yes')) return 'guide'
  return null
}
