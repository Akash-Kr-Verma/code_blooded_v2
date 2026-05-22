import { ProfileMenuItem } from '@/components/profile/ProfileMenuItem'
import { ProfileSection } from '@/components/profile/ProfileSection'

export function SettingsMenu({ items, onItemClick, className }) {
  return (
    <ProfileSection title="Settings" className={className}>
      {items.map((item, i) => (
        <ProfileMenuItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          description={item.description}
          index={i}
          onClick={() => onItemClick?.(item)}
        />
      ))}
    </ProfileSection>
  )
}
