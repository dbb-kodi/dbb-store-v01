// src/app/(site)/checkout/cancel/page.tsx
import Link from 'next/link'

export default function CheckoutCancelPage() {
  return (
    <section className="frame min-h-[70vh] flex flex-col justify-center py-24">
      <p className="eyebrow mb-6">Payment Cancelled</p>
      <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.84] text-dbb-cream">Still deciding.</h1>
      <p className="font-body text-lg text-dbb-ash mt-8 max-w-md leading-relaxed">
        Nothing was charged. Your bag is saved for when you&rsquo;re ready.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 mt-10">
        <Link href="/checkout" className="btn-primary">Back to Checkout</Link>
        <Link href="/collection" className="btn-outline">The Decision</Link>
      </div>
    </section>
  )
}
