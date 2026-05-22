import { useState } from 'react'
import { Fingerprint } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import { MenuRow } from '@/components/ui/MenuRow'
import { GlassSection } from '@/components/ui/GlassSection'
import { SettingRow } from '@/components/ui/SettingRow'
import {
  ActiveSessionsList,
  LinkedDevicesList,
  SecurityStatusCard,
} from '@/components/security'
import {
  activeSessions,
  changePinAction,
  linkedDevices,
  securityChecks,
  securityScore,
} from '@/features/security/data/security'
import { ROUTES } from '@/app/routes/paths'

export function SecurityCenterPage() {
  const [biometricEnabled, setBiometricEnabled] = useState(true)

  return (
    <FeaturePage
      title="Security Center"
      subtitle="Protect your wallet & account access"
      backFallback={ROUTES.profile}
      footer="Non-custodial · You control your keys"
      stagger
    >
      <SecurityStatusCard score={securityScore} checks={securityChecks} />

      <GlassSection title="Access control">
        <SettingRow
          icon={Fingerprint}
          label="Biometric lock"
          description="Face ID & fingerprint to open app"
          enabled={biometricEnabled}
          onToggle={setBiometricEnabled}
        />
        <MenuRow
          icon={changePinAction.icon}
          label={changePinAction.label}
          description={changePinAction.description}
          onClick={() => {}}
        />
      </GlassSection>

      <LinkedDevicesList devices={linkedDevices} onRevoke={() => {}} />

      <ActiveSessionsList sessions={activeSessions} onEndSession={() => {}} />
    </FeaturePage>
  )
}
