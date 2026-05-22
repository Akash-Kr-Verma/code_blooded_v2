import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScannerFrame } from '@/components/scan/ScannerFrame'
import { ScanBottomActions } from '@/features/scan/ScanBottomActions'
import { ScanNavbar } from '@/features/scan/ScanNavbar'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function ScanPage() {
  const navigate = useNavigate()
  const { pageTransition } = useMotion()
  const [flashOn, setFlashOn] = useState(false)

  return (
    <motion.div
      {...pageTransition}
      className={cn(
        'fixed inset-0 z-40 mx-auto flex max-w-md flex-col',
        'bg-canvas/95 safe-fullscreen',
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgb(124_58_237/0.18),transparent)]"
      />

      <ScanNavbar
        flashOn={flashOn}
        onToggleFlash={() => setFlashOn((on) => !on)}
        onBack={() => navigate(-1)}
      />

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="mb-8 text-center text-sm text-muted"
      >
        Align QR code within the frame to pay instantly
      </motion.p>

      <div className="relative flex flex-1 flex-col items-center justify-center">
        <ScannerFrame />

        <motion.button
          onClick={() => navigate('/send', {
            state: {
              prefillPhone: '+919876543210',
              prefillAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
            }
          })}
          className="mt-6 rounded-full bg-neon-purple/20 hover:bg-neon-purple/35 border border-neon-purple/40 px-5 py-2.5 text-xs font-semibold text-neon-cyan transition-all duration-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          Scan Demo Merchant QR Code
        </motion.button>
      </div>

      <ScanBottomActions
        onGallery={() => {}}
        onMyQr={() => navigate('/merchant/qr')}
      />
    </motion.div>
  )
}
