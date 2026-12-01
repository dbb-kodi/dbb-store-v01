// src/app/(site)/shipping-returns/page.tsx
import type { Metadata } from 'next'
import { LegalPage } from '@/components/layout/LegalPage'
import { DOMESTIC_RATES, INTERNATIONAL_RATE, FREE_SHIPPING_THRESHOLD, formatUSD } from '@/lib/commerce/shipping'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: 'DBB shipping rates, delivery times, returns and exchanges.',
  alternates: { canonical: '/shipping-returns' },
}

export default function ShippingReturnsPage() {
  const rates = [...DOMESTIC_RATES, INTERNATIONAL_RATE]
  return (
    <LegalPage eyebrow="Customer Care" title="Shipping & Returns" updated="December 2026">
      <h2>Shipping</h2>
      <p>
        Orders are processed within 1–3 business days. You&rsquo;ll receive a confirmation email when your
        order is placed and a tracking link when it ships.
      </p>

      <div className="not-prose my-8 border-y border-dbb-border divide-y divide-dbb-border">
        {rates.map((r) => (
          <div key={r.id} className="flex items-baseline justify-between gap-6 py-4">
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-dbb-cream">{r.label}</span>
            <span className="font-body text-sm text-dbb-ash">
              {r.minDays}–{r.maxDays} business days · {formatUSD(r.amount)}
            </span>
          </div>
        ))}
      </div>

      <p>
        Standard domestic shipping is complimentary on orders of <strong>{formatUSD(FREE_SHIPPING_THRESHOLD)}</strong> or
        more. International orders may be subject to import duties and taxes, which are the responsibility of the
        recipient. Delivery times are estimates and may vary during launches and holidays.
      </p>

      <h2>Returns</h2>
      <p>
        Unworn, unwashed items with original tags attached can be returned within <strong>30 days</strong> of delivery
        for a refund to the original payment method.
      </p>
      <ul>
        <li>Email {site.contact.supportEmail} with your order number to start a return.</li>
        <li>Return shipping is the customer&rsquo;s responsibility unless the item arrived damaged or incorrect.</li>
        <li>Refunds are issued within 5–10 business days of the return being received and inspected.</li>
        <li>Limited and final-sale items are marked as such and cannot be returned.</li>
      </ul>

      <h2>Exchanges</h2>
      <p>
        Need a different size? Contact us within 30 days of delivery. Exchanges are subject to availability; if
        your size is gone, we&rsquo;ll issue a refund instead.
      </p>

      <h2>Damaged or incorrect orders</h2>
      <p>
        If something isn&rsquo;t right, email {site.contact.supportEmail} within 7 days of delivery with your order
        number and a photo. We&rsquo;ll make it right at no cost to you.
      </p>
    </LegalPage>
  )
}
