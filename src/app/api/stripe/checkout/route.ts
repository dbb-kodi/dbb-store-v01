// src/app/api/stripe/checkout/route.ts
// Creates a Stripe Checkout session. Prices and stock are verified server-side —
// the client only sends variant ids and quantities.
// Disabled until NEXT_PUBLIC_STORE_LIVE=true.

import { NextResponse, type NextRequest } from 'next/server'
import { storeLive, site } from '@/config/site'
import { getVariant } from '@/lib/data/catalog'
import { findShortages } from '@/lib/commerce/inventory'
import { ratesForSubtotal, SHIPPING_COUNTRIES } from '@/lib/commerce/shipping'

export async function POST(request: NextRequest) {
  if (!storeLive) {
    return NextResponse.json(
      { message: `${site.collection.name} is not available for purchase yet.` },
      { status: 403 }
    )
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey) {
    return NextResponse.json({ message: 'Payments are not configured.' }, { status: 503 })
  }

  let lines: Array<{ variantId: string; quantity: number }>
  try {
    const body = await request.json()
    lines = (Array.isArray(body?.items) ? body.items : [])
      .map((i: { variantId?: unknown; quantity?: unknown }) => ({
        variantId: String(i.variantId ?? ''),
        quantity: Math.floor(Number(i.quantity)),
      }))
      .filter((l: { variantId: string; quantity: number }) => l.variantId && l.quantity > 0 && l.quantity <= 10)
      // Stripe metadata values are capped at 500 chars; 12 distinct lines stays well under.
      .slice(0, 12)
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }
  if (lines.length === 0) {
    return NextResponse.json({ message: 'Your bag is empty.' }, { status: 400 })
  }

  const resolved = lines.map((l) => ({ ...l, match: getVariant(l.variantId) }))
  if (resolved.some((r) => !r.match || !r.match.product.active)) {
    return NextResponse.json({ message: 'An item in your bag is no longer available.' }, { status: 409 })
  }

  const shortages = await findShortages(lines)
  if (shortages.length > 0) {
    return NextResponse.json(
      { message: 'Some sizes in your bag are not available in that quantity.', shortages },
      { status: 409 }
    )
  }

  try {
    const Stripe = (await import('stripe')).default
    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' })

    const subtotalCents = resolved.reduce(
      (sum, r) => sum + Math.round(r.match!.product.price * 100) * r.quantity,
      0
    )

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: resolved.map(({ match, quantity }) => ({
        quantity,
        price_data: {
          currency: 'usd',
          unit_amount: Math.round(match!.product.price * 100),
          product_data: {
            name: `${match!.product.name} — ${match!.variant.size}`,
            metadata: { variant_id: match!.variant.id, sku: match!.variant.sku },
            ...(match!.product.image_url ? { images: [new URL(match!.product.image_url, site.url).toString()] } : {}),
          },
        },
      })),
      shipping_address_collection: { allowed_countries: [...SHIPPING_COUNTRIES] },
      shipping_options: ratesForSubtotal(subtotalCents).map((rate) => ({
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: rate.label,
          fixed_amount: { amount: rate.amount, currency: 'usd' },
          delivery_estimate: {
            minimum: { unit: 'business_day', value: rate.minDays },
            maximum: { unit: 'business_day', value: rate.maxDays },
          },
        },
      })),
      automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === 'true' },
      metadata: { lines: JSON.stringify(lines.map((l) => [l.variantId, l.quantity])) },
      success_url: `${site.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site.url}/checkout/cancel`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json({ message: 'Checkout failed. Please try again.' }, { status: 500 })
  }
}
