import { motion } from 'framer-motion'
import { BadgeCheck, Store } from 'lucide-react'
import { InputField } from '@/components/ui/InputField'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function MerchantProfileCard({
  name,
  category,
  onNameChange,
  className,
}) {
  const reduced = useReducedMotion()
  const initial = name.trim().charAt(0).toUpperCase() || 'M'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn('surface-card overflow-hidden border-neon-purple/20 p-4', className)}
    >
      <div className="flex items-center gap-4">
        <motion.span
          className={cn(
            'flex size-14 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white',
            'gradient-primary shadow-neon-purple',
          )}
          animate={
            reduced
              ? undefined
              : {
                  boxShadow: [
                    '0 0 20px -4px rgb(168 85 247 / 0.5)',
                    '0 0 32px -2px rgb(59 130 246 / 0.4)',
                    '0 0 20px -4px rgb(168 85 247 / 0.5)',
                  ],
                }
          }
          transition={reduced ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {initial}
        </motion.span>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-neon-green/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neon-green">
              <BadgeCheck className="size-3" />
              Verified
            </span>
            <span className="text-[10px] text-muted-dim">{category}</span>
          </div>
          <InputField
            label="Merchant name"
            icon={Store}
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Your business name"
            className="!space-y-1"
          />
        </div>
      </div>
    </motion.div>
  )
}
