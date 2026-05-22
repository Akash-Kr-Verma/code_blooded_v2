import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { fadeUp, staggerContainer } from '@/lib/motion'

const colorMap = {
  purple: 'from-neon-purple-dim to-neon-purple',
  blue: 'from-neon-blue to-neon-cyan',
  orange: 'from-neon-orange to-neon-purple',
  green: 'from-neon-green to-neon-cyan',
  cyan: 'from-neon-cyan/80 to-neon-blue',
}

export function ServiceSelector({ services, value, onChange, className }) {
  const { scaleTap } = useMotion()

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.h2 variants={fadeUp} className="mb-3 text-xs font-semibold tracking-wide text-white/75">
        Bill / service
      </motion.h2>
      <motion.div variants={fadeUp} className="page-bleed flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {services.map((service, i) => {
          const selected = value === service.id
          const Icon = service.icon
          return (
            <motion.button
              key={service.id}
              type="button"
              variants={fadeUp}
              custom={i}
              onClick={() => onChange(service.id)}
              className={cn(
                'relative flex min-w-[88px] shrink-0 flex-col items-center gap-2 rounded-2xl border px-3 py-3.5 transition-colors duration-200',
                selected ? 'glass-premium surface-selected' : 'border-white/10 glass hover:border-white/20',
              )}
              {...scaleTap}
            >
              {selected ? (
                <motion.span
                  layoutId="recurring-service-glow"
                  className="absolute inset-0 rounded-2xl bg-neon-purple/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              ) : null}
              <span
                className={cn(
                  'relative flex size-10 items-center justify-center rounded-xl bg-gradient-to-br text-white',
                  colorMap[service.color] ?? colorMap.purple,
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span
                className={cn(
                  'relative text-center text-[11px] font-semibold leading-tight',
                  selected ? 'text-white' : 'text-muted',
                )}
              >
                {service.name}
              </span>
            </motion.button>
          )
        })}
      </motion.div>
    </motion.section>
  )
}
