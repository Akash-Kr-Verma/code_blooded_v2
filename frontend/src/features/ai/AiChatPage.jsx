import { useNavigate } from 'react-router-dom'
import { AiAgentIntro } from '@/components/chat/AiAgentIntro'
import { ChatComposer } from '@/components/chat/ChatComposer'
import { ChatHeader } from '@/components/chat/ChatHeader'
import { ChatMessageList } from '@/components/chat/ChatMessageList'
import { ChatShell } from '@/components/chat/ChatShell'
import { TypingIndicator } from '@/components/chat/TypingIndicator'
import {
  AI_AGENT,
  initialMessages,
  quickSuggestions,
} from '@/features/ai/data/chat'
import { useAiChat } from '@/hooks/useAiChat'

export function AiChatPage() {
  const navigate = useNavigate()
  const { messages, input, setInput, isTyping, sendMessage } = useAiChat({
    initialMessages,
  })

  return (
    <ChatShell>
      <ChatHeader
        title="AI Assistant"
        subtitle={`${AI_AGENT.name} · ${AI_AGENT.title}`}
        onBack={() => navigate(-1)}
      />

      <AiAgentIntro
        name={AI_AGENT.name}
        title={AI_AGENT.title}
        tagline={AI_AGENT.tagline}
        avatarSize="lg"
      />

      <ChatMessageList messages={messages} />

      <TypingIndicator visible={isTyping} />

      <ChatComposer
        input={input}
        onInputChange={setInput}
        onSend={sendMessage}
        onSuggestionSelect={sendMessage}
        suggestions={quickSuggestions}
        disabled={isTyping}
        placeholder={`Message ${AI_AGENT.name}...`}
      />
    </ChatShell>
  )
}
