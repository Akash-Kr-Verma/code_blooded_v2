import { Zap } from 'lucide-react'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { IconButton } from '@/components/ui/IconButton'
import { cn } from '@/lib/cn'

export function ScanNavbar({ flashOn, onToggleFlash, onBack }) {
  return (
    <ScreenHeader
      title="Scan & Pay"
      onBack={onBack}
      rightAction={
        <IconButton
          label={flashOn ? 'Turn flash off' : 'Turn flash on'}
          onClick={onToggleFlash}
          className={cn(flashOn && 'bg-neon-purple/25 ring-1 ring-neon-purple/50')}
        >
          <Zap
            className={cn('size-5', flashOn ? 'fill-neon-purple text-neon-purple' : 'text-white/90')}
            strokeWidth={1.75}
          />
        </IconButton>
      }
    />
  )
}
