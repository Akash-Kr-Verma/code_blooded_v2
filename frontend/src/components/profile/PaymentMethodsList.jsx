import { motion } from 'framer-motion'
import { Building2, CreditCard, Plus, Smartphone } from 'lucide-react'
import { ProfileSection } from '@/components/profile/ProfileSection'
import { fadeUp, scaleTap } from '@/lib/motion'
import { cn } from '@/lib/cn'

const typeIcons = {
  card: CreditCard,
  upi: Smartphone,
  bank: Building2,
}

const typeColors = {
  card: 'from-neon-purple-dim/30 to-neon-purple/20 text-neon-purple',
  upi: 'from-neon-green/20 to-neon-cyan/10 text-neon-green',
  bank: 'from-neon-blue/20 to-neon-cyan/10 text-neon-blue',
}

function PaymentMethodRow({ method, index }) {
  const Icon = typeIcons[method.type] ?? CreditCard

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="flex items-center gap-3 px-4 py-3.5"
    >
      <span
        className={cn(
          'flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br',
          typeColors[method.type] ?? typeColors.card,
        )}
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <motion.div className="min-w-0 flex-1">
        <motion.div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-white">{method.label}</p>
          {method.isDefault ? (
            <span className="rounded-md bg-neon-cyan/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-neon-cyan">
              Default
            </span>
          ) : null}
        </motion.div>
        <p className="mt-0.5 text-xs text-muted">
          {method.detail}
          {method.expiry ? ` · Exp ${method.expiry}` : ''}
        </p>
      </motion.div>
    </motion.div>
  )
}

export function PaymentMethodsList({ methods, onAddMethod, className }) {
  return (
    <ProfileSection
      title="Bank & payment methods"
      className={className}
      action={
        <motion.button
          type="button"
          onClick={onAddMethod}
          className="flex items-center gap-1 text-xs font-semibold text-neon-purple"
          {...scaleTap}
        >
          <Plus className="size-3.5" />
          Link
        </motion.button>
      }
    >
      {methods.map((method, i) => (
        <PaymentMethodRow key={method.id} method={method} index={i} />
      ))}
    </ProfileSection>
  )
}
