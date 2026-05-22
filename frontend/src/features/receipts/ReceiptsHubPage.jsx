import { useNavigate } from 'react-router-dom'
import { Gem } from 'lucide-react'
import { FeaturePage } from '@/components/layout/FeaturePage'
import { GradientButton } from '@/components/ui/GradientButton'
import { LinkCard } from '@/components/ui/LinkCard'
import { PageHeading } from '@/components/ui/PageHeading'
import { defaultReceipt, formatReceiptDate } from '@/features/receipts/data/receipt'
import { ROUTES } from '@/app/routes/paths'

export function ReceiptsHubPage() {
  const navigate = useNavigate()

  return (
    <FeaturePage
      customHeader={
        <PageHeading
          title="NFT Receipts"
          description="Collectible on-chain proof of your payments"
          className="mb-6"
        />
      }
    >
      <LinkCard
        icon={Gem}
        title={defaultReceipt.title}
        description={`${defaultReceipt.amount} ${defaultReceipt.currency} · ${defaultReceipt.recipient}`}
        meta={formatReceiptDate(defaultReceipt.date)}
        onClick={() => navigate(ROUTES.nftReceipt, { state: defaultReceipt })}
        className="mb-4"
      />

      <GradientButton
        size="lg"
        className="w-full gap-2"
        onClick={() => navigate(ROUTES.nftReceipt, { state: defaultReceipt })}
      >
        <Gem className="size-5" />
        View Latest Receipt
      </GradientButton>
    </FeaturePage>
  )
}
