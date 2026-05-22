export function groupMessagesWithDates(messages) {
  const items = []
  let lastDateKey = null

  for (const message of messages) {
    const dateKey = getDateKey(message.timestamp)
    if (dateKey !== lastDateKey) {
      items.push({ type: 'divider', id: `divider-${dateKey}`, label: formatDividerLabel(message.timestamp) })
      lastDateKey = dateKey
    }
    items.push({ type: 'message', ...message })
  }

  return items
}

function getDateKey(timestamp) {
  if (!timestamp) return 'unknown'
  const d = parseTimestamp(timestamp)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

function parseTimestamp(timestamp) {
  const today = new Date()
  const timeMatch = timestamp.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i)
  if (timeMatch) {
    const d = new Date(today)
    let hours = parseInt(timeMatch[1], 10)
    const minutes = parseInt(timeMatch[2], 10)
    const meridiem = timeMatch[3]?.toUpperCase()
    if (meridiem === 'PM' && hours < 12) hours += 12
    if (meridiem === 'AM' && hours === 12) hours = 0
    d.setHours(hours, minutes, 0, 0)
    return d
  }
  return new Date(timestamp)
}

function formatDividerLabel(timestamp) {
  const d = parseTimestamp(timestamp)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const msgDay = new Date(d)
  msgDay.setHours(0, 0, 0, 0)
  const diff = today.getTime() - msgDay.getTime()
  if (diff === 0) return 'Today'
  if (diff === 86400000) return 'Yesterday'
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
