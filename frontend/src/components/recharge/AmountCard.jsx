import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

export function AmountCard({ amount, selected, popular, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn(
        'relative flex flex-col items-center justify-center rounded-2xl border py-4',
        'transition-all duration-200',
        selected
          ? 'border-neon-purple/50 glass-premium shadow-neon-purple'
          : 'border-white/10 glass hover:border-neon-purple/30 hover:bg-white/[0.06]',
      )}
      {...scaleTap}
    >
      {selected && (
        <motion.span
          layoutId="recharge-amount-active"
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-purple/15 to-neon-blue/10"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      {popular && (
        <span className="absolute -top-2 right-2 rounded-full bg-neon-orange/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
          Hot
        </span>
      )}
      <span className="relative font-mono text-lg font-bold text-white">₹{amount}</span>
    </motion.button>
  )
}
