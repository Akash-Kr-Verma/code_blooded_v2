export const chainColorMap = {
  purple: {
    badge: 'from-neon-purple-dim to-neon-purple',
    ring: 'ring-neon-purple/50',
    glow: 'shadow-neon-purple',
  },
  blue: {
    badge: 'from-neon-blue to-neon-cyan',
    ring: 'ring-neon-blue/50',
    glow: 'shadow-neon-blue',
  },
  cyan: {
    badge: 'from-neon-cyan/80 to-neon-blue',
    ring: 'ring-neon-cyan/50',
    glow: 'shadow-neon-blue',
  },
  orange: {
    badge: 'from-neon-orange to-neon-purple',
    ring: 'ring-neon-orange/50',
    glow: 'shadow-neon-purple',
  },
  green: {
    badge: 'from-neon-green to-neon-cyan',
    ring: 'ring-neon-green/50',
    glow: 'shadow-neon-green',
  },
  slate: {
    badge: 'from-white/20 to-white/10',
    ring: 'ring-white/30',
    glow: '',
  },
}

export const avatarColorMap = {
  purple: 'from-neon-purple-dim to-neon-purple',
  blue: 'from-neon-blue to-neon-cyan',
  orange: 'from-neon-orange to-neon-purple',
  green: 'from-neon-green to-neon-cyan',
}

export function getChainColors(color = 'purple') {
  return chainColorMap[color] ?? chainColorMap.purple
}
