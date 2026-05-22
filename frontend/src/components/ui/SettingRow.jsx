import { Switch } from '@/components/ui/Switch'
import { MenuRow } from '@/components/ui/MenuRow'

export function SettingRow({
  icon,
  label,
  description,
  enabled,
  onToggle,
  index = 0,
}) {
  return (
    <MenuRow
      icon={icon}
      label={label}
      description={description}
      index={index}
      as="div"
      trailing={<Switch checked={enabled} onChange={onToggle} aria-label={label} />}
      className="!cursor-default hover:!bg-transparent"
    />
  )
}
