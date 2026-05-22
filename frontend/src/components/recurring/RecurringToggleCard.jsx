import { CalendarClock } from 'lucide-react'
import { ToggleCard } from '@/components/ui/ToggleCard'

export function RecurringToggleCard({ enabled, onToggle, className }) {
  return (
    <ToggleCard
      icon={CalendarClock}
      title="Recurring payments"
      description="Automate bills on a schedule"
      enabledDescription="Auto-pay is active"
      enabled={enabled}
      onToggle={onToggle}
      layoutId="recurring-toggle-glow"
      className={className}
    />
  )
}
