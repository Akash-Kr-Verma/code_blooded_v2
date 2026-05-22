import { motion } from 'framer-motion'
import { QuickSuggestion } from '@/components/chat/QuickSuggestion'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function QuickSuggestionsBar({ suggestions, onSelect, disabled, className }) {
  if (!suggestions?.length) return null

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={1}
      className={cn(
        'flex gap-2 overflow-x-auto pb-1 scrollbar-none',
        '-mx-1 px-1',
        className,
      )}
    >
      {suggestions.map((item) => {
        const id = typeof item === 'string' ? item : item.id
        const label = typeof item === 'string' ? item : item.label
        return (
          <QuickSuggestion
            key={id}
            disabled={disabled}
            onClick={() => onSelect(label)}
          >
            {label}
          </QuickSuggestion>
        )
      })}
    </motion.div>
  )
}
