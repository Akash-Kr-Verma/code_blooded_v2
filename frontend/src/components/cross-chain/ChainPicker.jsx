import { SelectableGrid } from '@/components/ui/SelectableGrid'

export function ChainPicker({
  label,
  chains,
  value,
  onChange,
  layoutId,
  disabledId,
  className,
}) {
  return (
    <SelectableGrid
      title={label}
      variant="card"
      columns={2}
      items={chains}
      value={value}
      onChange={onChange}
      layoutId={layoutId}
      disabledId={disabledId}
      className={className}
    />
  )
}
