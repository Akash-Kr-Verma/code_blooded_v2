import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  ArrowDownLeft,
  Bot,
  Gem,
  History,
  Phone,
  QrCode,
  Receipt,
  Smartphone,
} from 'lucide-react'
import { QuickAction } from '@/components/ui/QuickAction'
import { ROUTES } from '@/app/routes/paths'
import { staggerContainer, fadeUp } from '@/lib/motion'

const actions = [
  { icon: QrCode, label: 'Scan QR', to: ROUTES.scan },
  { icon: Phone, label: 'Send to Number', to: ROUTES.send },
  { icon: Smartphone, label: 'Recharge', to: ROUTES.recharge },
  { icon: Receipt, label: 'Pay Bills', to: ROUTES.recharge },
  { icon: ArrowDownLeft, label: 'Request', to: ROUTES.request },
  { icon: History, label: 'History', to: ROUTES.history },
  { icon: Gem, label: 'NFT Receipts', to: ROUTES.receipts },
  { icon: Bot, label: 'AI Agent', to: ROUTES.ai },
]

export function QuickActionsGrid() {
  const navigate = useNavigate()

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mb-6"
    >
      <motion.h2
        variants={fadeUp}
        className="mb-4 text-xs font-semibold tracking-wide text-white/75"
      >
        Quick Actions
      </motion.h2>
      <div className="grid grid-cols-4 gap-y-5 gap-x-2">
        {actions.map((action) => (
          <motion.div key={action.label} variants={fadeUp}>
            <QuickAction
              icon={action.icon}
              label={action.label}
              onClick={action.to ? () => navigate(action.to) : undefined}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
