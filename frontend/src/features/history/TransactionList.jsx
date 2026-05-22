import { AnimatePresence, motion } from 'framer-motion'
import { TransactionCard } from '@/components/history/TransactionCard'
import { fadeUp } from '@/lib/motion'

export function TransactionList({ groups, onSelect }) {
  let index = 0

  return (
    <AnimatePresence mode="popLayout">
      {groups.map(([label, items]) => (
        <motion.section
          key={label}
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mb-6"
        >
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted"
          >
            {label}
          </motion.h2>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {items.map((tx) => {
                const i = index++
                return (
                  <motion.div
                    key={tx.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                  >
                    <TransactionCard
                      transaction={tx}
                      index={i}
                      onClick={() => onSelect?.(tx)}
                    />
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </motion.section>
      ))}
    </AnimatePresence>
  )
}
