import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap } from '@/lib/motion'

export function FrequencySelect({ options, value, onChange, className }) {
  const [open, setOpen] = useState(false)
  const selected = options.find((o) => o.value === value) ?? options[0]

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={2}
      className={cn('relative space-y-2', className)}
    >
      <label className="text-sm font-medium text-muted">Frequency</label>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5',
          'glass transition-colors',
          open
            ? 'border-neon-purple/40 ring-1 ring-neon-purple/30'
            : 'border-white/10 hover:border-white/20',
        )}
        {...scaleTap}
      >
        <span className="text-left">
          <span className="block text-sm font-semibold text-white">{selected.label}</span>
          <span className="text-xs text-muted">{selected.description}</span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="size-5 text-muted" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'absolute top-full z-20 mt-2 w-full overflow-hidden rounded-2xl',
              'glass-premium border border-white/10 shadow-neon-purple',
            )}
          >
            {options.map((option) => {
              const active = value === option.value
              return (
                <motion.button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 px-4 py-3 text-left',
                    'hover:bg-white/[0.06]',
                    active && 'bg-neon-purple/10',
                  )}
                  {...scaleTap}
                >
                  <span>
                    <span className="block text-sm font-medium text-white">{option.label}</span>
                    <span className="text-xs text-muted">{option.description}</span>
                  </span>
                  {active ? <Check className="size-4 text-neon-purple" /> : null}
                </motion.button>
              )
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}
