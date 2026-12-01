// src/lib/commerce/shipping.ts
// Shipping rates offered at Stripe Checkout. Amounts are in cents (USD).
// Working values — confirm carrier costs and delivery windows before launch.

export interface ShippingRate {
  id: string
  label: string
  amount: number
  minDays: number
  maxDays: number
}

/** Orders at or above this subtotal (cents) get free standard domestic shipping. */
export const FREE_SHIPPING_THRESHOLD = 15000

export const DOMESTIC_RATES: ShippingRate[] = [
  { id: 'standard', label: 'Standard', amount: 800, minDays: 3, maxDays: 7 },
  { id: 'express', label: 'Express', amount: 2000, minDays: 1, maxDays: 3 },
]

export const INTERNATIONAL_RATE: ShippingRate = {
  id: 'international',
  label: 'International',
  amount: 3500,
  minDays: 7,
  maxDays: 21,
}

/** Countries Stripe will collect shipping addresses for. ISO 3166-1 alpha-2. */
export const SHIPPING_COUNTRIES = ['US', 'CA', 'GB', 'IE', 'FR', 'DE', 'NL', 'BE', 'IT', 'ES', 'AU', 'NZ'] as const

/** Rates for a given subtotal, free standard shipping applied when it qualifies. */
export function ratesForSubtotal(subtotalCents: number): ShippingRate[] {
  const free = subtotalCents >= FREE_SHIPPING_THRESHOLD
  return [
    ...DOMESTIC_RATES.map((r) =>
      r.id === 'standard' && free ? { ...r, label: 'Standard — Complimentary', amount: 0 } : r
    ),
    INTERNATIONAL_RATE,
  ]
}

export const formatUSD = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100)
