import { motion } from 'framer-motion'
import { AmountCard } from '@/components/recharge/AmountCard'
import { fadeUp, staggerContainer } from '@/lib/motion'

const popularAmounts = new Set([199, 299])

export function AmountCardGrid({ amounts, value, onChange, className }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.h2
        variants={fadeUp}
        className="mb-3 text-sm font-semibold text-white/80"
      >
        Recharge amount
      </motion.h2>
      <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3">
        {amounts.map((amount) => (
          <AmountCard
            key={amount}
            amount={amount}
            selected={value === amount}
            popular={popularAmounts.has(amount)}
            onClick={() => onChange(amount)}
          />
        ))}
      </motion.div>
    </motion.section>
  )
}
