'use client'
// src/app/(site)/checkout/page.tsx
// Order review → Stripe Checkout. Shows a holding state while the store is not live.

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from '@/lib/store/cart'
import { site, storeLive } from '@/config/site'
import { FREE_SHIPPING_THRESHOLD, formatUSD } from '@/lib/commerce/shipping'
import { trackEvent } from '@/lib/analytics'

export default function CheckoutPage() {
  const { items, subtotal } = useCart()
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => setMounted(true), [])

  if (!storeLive) {
    return (
      <section className="frame min-h-[70vh] flex flex-col justify-center py-24">
        <p className="eyebrow mb-6">Checkout</p>
        <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.84] text-dbb-cream">Not yet.</h1>
        <p className="font-body text-lg text-dbb-ash mt-8 max-w-md">
          {site.collection.name} isn&rsquo;t open for purchase. Join early access to hear first.
        </p>
        <Link href="/#early-access" className="btn-primary mt-10 self-start">Get Early Access</Link>
      </section>
    )
  }

  const list = mounted ? items : []
  const sub = mounted ? subtotal() : 0

  const handleCheckout = async () => {
    if (list.length === 0) return
    setLoading(true)
    setError('')
    trackEvent('begin_checkout', { value: sub, currency: 'USD' })
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: list.map((i) => ({ variantId: i.variantId, quantity: i.quantity })) }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else setError(data.message ?? 'Checkout is currently unavailable.')
    } catch {
      setError('Checkout is currently unavailable.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="frame max-w-3xl pt-16 sm:pt-24 pb-28">
      <p className="eyebrow mb-6">Review</p>
      <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.85] text-dbb-cream mb-14">Checkout</h1>

      {list.length === 0 ? (
        <div className="py-16">
          <p className="font-display text-5xl text-dbb-border">Your bag is empty.</p>
          <Link href="/collection" className="link-line mt-8">{site.collection.name}</Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-dbb-border border-y border-dbb-border mb-10">
            {list.map((item) => (
              <li key={item.variantId} className="flex justify-between gap-6 py-5">
                <div>
                  <p className="font-body text-base text-dbb-cream">{item.productName}</p>
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-dbb-steel mt-1">
                    {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="font-mono text-sm text-dbb-cream">${(item.price * item.quantity).toFixed(2)}</p>
              </li>
            ))}
          </ul>

          <div className="flex justify-between mb-2">
            <span className="eyebrow">Subtotal</span>
            <span className="font-mono text-base text-dbb-cream">${sub.toFixed(2)}</span>
          </div>
          <p className="font-body text-xs text-dbb-muted mb-10">
            Shipping and taxes calculated on the next step. Complimentary standard shipping over {formatUSD(FREE_SHIPPING_THRESHOLD)}.
          </p>

          <button onClick={handleCheckout} disabled={loading} className="btn-primary w-full">
            {loading ? 'Redirecting…' : 'Proceed to Payment'}
          </button>
          {error && <p role="alert" className="font-mono text-[11px] text-dbb-ash mt-4">{error}</p>}
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-dbb-muted text-center mt-6">Secure payment by Stripe</p>
        </>
      )}
    </section>
  )
}
