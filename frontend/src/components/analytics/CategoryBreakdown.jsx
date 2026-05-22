import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp, staggerContainer } from '@/lib/motion'

const colorMap = {
  purple: 'from-neon-purple-dim to-neon-purple',
  blue: 'from-neon-blue to-neon-cyan',
  orange: 'from-neon-orange to-neon-purple',
  cyan: 'from-neon-cyan/80 to-neon-blue',
  green: 'from-neon-green to-neon-cyan',
}

const barColors = {
  purple: 'bg-gradient-to-r from-neon-purple-dim to-neon-purple',
  blue: 'bg-gradient-to-r from-neon-blue to-neon-cyan',
  orange: 'bg-gradient-to-r from-neon-orange to-neon-purple',
  cyan: 'bg-gradient-to-r from-neon-cyan to-neon-blue',
  green: 'bg-gradient-to-r from-neon-green to-neon-cyan',
}

export function CategoryBreakdown({ categories, className }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('surface-card p-4', className)}
    >
      <motion.h2 variants={fadeUp} className="mb-4 text-xs font-semibold tracking-wide text-white/75">
        Category breakdown
      </motion.h2>
      <motion.div variants={fadeUp} className="space-y-4">
        {categories.map((cat, i) => {
          const Icon = cat.icon
          return (
            <motion.div key={cat.id} variants={fadeUp} custom={i}>
              <motion.div className="mb-2 flex items-center justify-between gap-2">
                <motion.div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white',
                      colorMap[cat.color] ?? colorMap.purple,
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="truncate text-sm font-medium text-white">
                    {cat.name}
                  </span>
                </motion.div>
                <span className="shrink-0 font-mono text-sm font-semibold text-neon-cyan">
                  ${cat.amount.toFixed(0)}
                </span>
              </motion.div>
              <motion.div className="flex items-center gap-2">
                <motion.div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className={cn('h-full rounded-full', barColors[cat.color] ?? barColors.purple)}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percent}%` }}
                    transition={{
                      delay: 0.2 + i * 0.08,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </motion.div>
                <span className="w-8 text-right text-[10px] font-semibold text-muted">
                  {cat.percent}%
                </span>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.section>
  )
}
