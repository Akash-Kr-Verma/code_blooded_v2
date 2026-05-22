import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { OnboardingCarousel } from '@/components/onboarding/OnboardingCarousel'
import { ROUTES } from '@/app/routes/paths'
import { hasCompletedOnboarding, completeOnboarding } from '@/lib/onboarding'
import { fadeIn } from '@/lib/motion'
import { cn } from '@/lib/cn'
import { GradientButton } from '@/components/ui/GradientButton'
import { useEffect } from 'react'

export function OnboardingPage() {
  const navigate = useNavigate()
  const { user, loginWithMetaMask, syncing } = useAuth()

  useEffect(() => {
    // If already fully authenticated and sync'd, go to home
    if (user) {
      navigate(ROUTES.home, { replace: true })
    }
  }, [user, navigate])

  const finish = () => {
    completeOnboarding()
    loginWithMetaMask()
  }

  const showLoginOnly = hasCompletedOnboarding()

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className={cn(
        'relative mx-auto min-h-dvh w-full max-w-md overflow-hidden bg-canvas',
        'bg-mesh-ai flex flex-col',
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 mx-auto max-w-md bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgb(124_58_237/0.2),transparent_55%)]"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgb(168 85 247 / 0.1) 1px, transparent 1px),
            linear-gradient(rgb(168 85 247 / 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      {showLoginOnly ? (
        <div className="relative z-10 flex min-h-dvh flex-col justify-between px-6 py-12">
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl gradient-primary text-sm font-bold text-white shadow-neon-purple">
              W3
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">Web3 Pay</span>
          </div>

          {/* Center Card */}
          <div className="my-auto space-y-6">
            <div className="text-center space-y-3">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue text-3xl shadow-neon-purple animate-pulse">
                ⚡
              </div>
              <h1 className="title-page text-3xl font-extrabold tracking-tight mt-4">Welcome Back</h1>
              <p className="subtitle-page mx-auto max-w-[280px]">
                Access your secure decentralized wallet and instant payment engine.
              </p>
            </div>

            <div className="space-y-3">
              <GradientButton
                type="button"
                size="lg"
                className="w-full shadow-neon-purple"
                onClick={loginWithMetaMask}
                disabled={syncing}
              >
                {syncing ? 'Connecting...' : 'Connect MetaMask'}
              </GradientButton>

              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('web3-pay-onboarding-complete')
                  window.location.reload()
                }}
                className="w-full text-center text-xs font-semibold text-muted hover:text-white transition-colors py-2"
              >
                Show Intro Slides
              </button>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-[10px] text-muted-dim leading-relaxed">
            By connecting, you agree to our Terms of Service <br /> and Privacy Policy. Secured by Web3 Pay.
          </p>
        </div>
      ) : (
        <OnboardingCarousel onComplete={finish} onSkip={finish} className="relative z-10" />
      )}
    </motion.div>
  )
}
