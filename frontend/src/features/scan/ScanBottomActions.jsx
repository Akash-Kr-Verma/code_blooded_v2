import { motion } from 'framer-motion'
import { Image, QrCode } from 'lucide-react'
import { ScanActionButton } from '@/components/scan/ScanActionButton'
import { fadeUp } from '@/lib/motion'

export function ScanBottomActions({ onGallery, onMyQr }) {
  return (
    <motion.div
      custom={2}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="mt-auto flex gap-3 pt-6"
    >
      <ScanActionButton icon={Image} label="Gallery" onClick={onGallery} />
      <ScanActionButton icon={QrCode} label="My QR" onClick={onMyQr} />
    </motion.div>
  )
}
