import { SelectableGrid } from '@/components/ui/SelectableGrid'

export function OperatorSelect({ operators, value, onChange, className }) {
  return (
    <SelectableGrid
      title="Select operator"
      variant="avatar"
      columns={4}
      items={operators}
      value={value}
      onChange={onChange}
      className={className}
    />
  )
}
