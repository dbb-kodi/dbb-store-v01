'use client'
// src/app/(site)/checkout/success/page.tsx
import { useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/store/cart'

export default function CheckoutSuccessPage() {
  const { clear } = useCart()

  useEffect(() => {
    clear()
  }, [clear])

  return (
    <section className="frame min-h-[70vh] flex flex-col justify-center py-24">
      <p className="eyebrow mb-6 flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 bg-dbb-crimson" aria-hidden="true" />
        Order Confirmed
      </p>
      <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.84] text-dbb-cream">Decision made.</h1>
      <p className="font-body text-lg text-dbb-ash mt-8 max-w-md leading-relaxed">
        Thank you. Your confirmation is on its way to your inbox, and tracking follows when your order ships.
      </p>
      <Link href="/" className="link-line mt-10 self-start">Return home</Link>
    </section>
  )
}
