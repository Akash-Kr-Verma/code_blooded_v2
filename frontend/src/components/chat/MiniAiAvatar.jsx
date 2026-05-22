import { Bot } from 'lucide-react'
import { cn } from '@/lib/cn'

export function MiniAiAvatar({ className }) {
  return (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-xl',
        'gradient-primary shadow-[0_0_16px_-2px_rgb(168_85_247/0.6)] ring-1 ring-white/20',
        className,
      )}
    >
      <Bot className="size-4 text-white" strokeWidth={2} />
    </span>
  )
}
