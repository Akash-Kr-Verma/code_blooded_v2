import { cn } from '@/lib/cn'

const networkStyles = {
  polygon: 'bg-neon-purple/15 text-neon-purple ring-neon-purple/30',
  base: 'bg-neon-blue/15 text-neon-blue ring-neon-blue/30',
  ethereum: 'bg-white/10 text-white/80 ring-white/20',
  arbitrum: 'bg-neon-cyan/15 text-neon-cyan ring-neon-cyan/30',
}

export function NetworkBadge({ network, className }) {
  const key = network?.toLowerCase().replace(/\s+/g, '') ?? 'polygon'
  const styleKey = Object.keys(networkStyles).find((k) => key.includes(k)) ?? 'polygon'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1',
        networkStyles[styleKey],
        className,
      )}
    >
      {network}
    </span>
  )
}
