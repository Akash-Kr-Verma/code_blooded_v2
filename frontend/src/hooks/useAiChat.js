import { useCallback, useEffect, useRef, useState } from 'react'
import { createMessage, getAiReply } from '@/features/ai/data/chat'

const DEFAULT_DELAY_MS = 900

export function useAiChat({
  initialMessages,
  replyDelay = DEFAULT_DELAY_MS,
  getReply = getAiReply,
} = {}) {
  const [messages, setMessages] = useState(initialMessages ?? [])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const appendMessage = useCallback((role, content) => {
    setMessages((prev) => [...prev, createMessage(role, content)])
  }, [])

  const sendMessage = useCallback(
    (text) => {
      const trimmed = text?.trim()
      if (!trimmed || isTyping) return false

      appendMessage('user', trimmed)
      setInput('')
      setIsTyping(true)

      timeoutRef.current = setTimeout(() => {
        appendMessage('assistant', getReply(trimmed))
        setIsTyping(false)
        timeoutRef.current = null
      }, replyDelay)

      return true
    },
    [appendMessage, getReply, isTyping, replyDelay],
  )

  return {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
    canSend: Boolean(input.trim()) && !isTyping,
  }
}
