import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap, staggerContainer } from '@/lib/motion'

export function FundPresetGrid({ amounts, value, onChange, className }) {
  const selectedNum = Number(value)

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.h2 variants={fadeUp} className="mb-3 text-sm font-semibold text-white/80">
        Quick amounts
      </motion.h2>
      <motion.div variants={fadeUp} className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {amounts.map((amount) => {
          const selected = selectedNum === amount
          return (
            <motion.button
              key={amount}
              type="button"
              onClick={() => onChange(String(amount))}
              className={cn(
                'relative rounded-xl border py-2.5 text-sm font-semibold transition-colors',
                selected
                  ? 'border-neon-purple/50 glass-premium text-white shadow-neon-purple'
                  : 'border-white/10 glass text-muted hover:border-neon-purple/30 hover:text-white',
              )}
              {...scaleTap}
            >
              {selected && (
                <motion.span
                  layoutId="add-funds-preset"
                  className="absolute inset-0 rounded-xl bg-neon-purple/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">${amount}</span>
            </motion.button>
          )
        })}
      </motion.div>
    </motion.section>
  )
}
