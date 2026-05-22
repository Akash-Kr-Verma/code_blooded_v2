import { motion } from 'framer-motion'
import { LogOut } from 'lucide-react'
import { SecuritySection } from '@/components/security/SecuritySection'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap } from '@/lib/motion'

export function LinkedDevicesList({ devices, onRevoke, className }) {
  return (
    <SecuritySection title="Linked devices" className={className}>
      {devices.map((device, i) => {
        const Icon = device.icon
        return (
          <motion.div
            key={device.id}
            variants={fadeUp}
            custom={i}
            className="flex items-center gap-3 px-4 py-3.5"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-neon-cyan">
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <motion.div className="min-w-0 flex-1">
              <motion.div className="flex items-center gap-2">
                <p className="truncate text-sm font-semibold text-white">{device.name}</p>
                {device.isCurrent ? (
                  <span className="shrink-0 rounded-md bg-neon-green/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-neon-green">
                    This device
                  </span>
                ) : null}
              </motion.div>
              <p className="text-xs text-muted">
                {device.os} · {device.location}
              </p>
              <p className="text-[10px] text-muted-dim">{device.lastActive}</p>
            </motion.div>
            {!device.isCurrent ? (
              <motion.button
                type="button"
                aria-label={`Remove ${device.name}`}
                onClick={() => onRevoke?.(device.id)}
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xl',
                  'border border-neon-orange/30 bg-neon-orange/10 text-neon-orange',
                )}
                {...scaleTap}
              >
                <LogOut className="size-4" />
              </motion.button>
            ) : null}
          </motion.div>
        )
      })}
    </SecuritySection>
  )
}
