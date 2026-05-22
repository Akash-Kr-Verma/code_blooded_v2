import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Settings } from 'lucide-react'
import { WalletConnectionModal } from '@/components/wallet'
import { IconButton } from '@/components/ui/IconButton'
import { PageHeading } from '@/components/ui/PageHeading'
import { useAuth } from '@/context/AuthContext'
import {
  ProfileCard,
  ConnectedWallets,
  PaymentMethodsList,
  SettingsMenu,
  SupportSection,
  LogoutButton,
} from '@/components/profile'
import {
  paymentMethods,
  settingsMenu,
  supportMenu,
} from '@/features/profile/data/profile'
import { ROUTES } from '@/app/routes/paths'
import { useMotion } from '@/hooks/useMotion'

export function ProfilePage() {
  const navigate = useNavigate()
  const { pageTransition: pageMotion } = useMotion()
  const { user, logout: appLogout } = useAuth()
  const [walletModalOpen, setWalletModalOpen] = useState(false)

  const profileUser = useMemo(() => {
    const name = user?.full_name || user?.email?.split('@')[0] || 'Web3 User'
    return {
      avatarInitial: name[0].toUpperCase(),
      name,
      email: user?.email || 'No email provided',
      phone: user?.phone_number || 'No phone number provided',
      kycStatus: 'Verified',
      tier: 'Premium',
      memberSince: user?.created_at 
        ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        : new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    }
  }, [user])

  const connectedWalletsList = useMemo(() => {
    if (!user?.wallet_address) return []
    return [
      {
        id: '1',
        name: 'MetaMask Wallet',
        address: user.wallet_address,
        isPrimary: true,
        network: 'Base Sepolia'
      }
    ]
  }, [user?.wallet_address])

  const handleLogout = async () => {
    await appLogout()
    navigate(ROUTES.onboarding, { replace: true })
  }

  const handleSupport = (item) => {
    if (item.id === 'chat') {
      navigate(ROUTES.ai)
      return
    }
  }

  const handleSettings = (item) => {
    if (item.id === 'security' || item.id === 'biometrics') {
      navigate(ROUTES.security)
      return
    }
    if (item.id === 'notifications') return
  }

  return (
    <motion.div {...pageMotion} className="flex min-h-0 flex-1 flex-col pb-1">
      <PageHeading
        title="Profile"
        description="Manage account & preferences"
        action={
          <IconButton label="Account settings">
            <Settings className="size-5" strokeWidth={1.75} />
          </IconButton>
        }
      />

      <ProfileCard user={profileUser} onEdit={() => {}} />

      <ConnectedWallets wallets={connectedWalletsList} onAddWallet={() => setWalletModalOpen(true)} />

      <PaymentMethodsList methods={paymentMethods} onAddMethod={() => {}} />

      <SettingsMenu items={settingsMenu} onItemClick={handleSettings} />

      <SupportSection items={supportMenu} onItemClick={handleSupport} />

      <LogoutButton onLogout={handleLogout} className="mt-2" />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-5 text-center text-[11px] leading-relaxed text-muted-dim"
      >
        Web3 Pay v1.0 · Connected via Web3 Pay
      </motion.p>

      <WalletConnectionModal
        isOpen={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        onConnected={() => {}}
      />
    </motion.div>
  )
}
