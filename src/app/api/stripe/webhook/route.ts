// src/app/api/stripe/webhook/route.ts
// Records paid orders and decrements inventory.
import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { decrementStock } from '@/lib/commerce/inventory'

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ received: true })
  }

  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')
    if (!signature) return NextResponse.json({ error: 'No signature' }, { status: 400 })

    const Stripe = (await import('stripe')).default
    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' })
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object
      const lines: Array<[string, number]> = JSON.parse(session.metadata?.lines ?? '[]')
      const stockLines = lines.map(([variantId, quantity]) => ({ variantId, quantity }))

      const supabase = createAdminClient()
      if (supabase) {
        // Idempotent on the Stripe session id (unique constraint) so retries don't double-count.
        const { data: order, error } = await supabase
          .from('orders')
          .insert({
            stripe_session_id: session.id,
            stripe_payment_intent: typeof session.payment_intent === 'string' ? session.payment_intent : null,
            guest_email: session.customer_details?.email ?? null,
            status: 'paid',
            subtotal: (session.amount_subtotal ?? 0) / 100,
            shipping_cost: (session.shipping_cost?.amount_total ?? 0) / 100,
            total: (session.amount_total ?? 0) / 100,
            shipping_address: session.shipping_details ?? null,
          })
          .select('id')
          .single()

        if (error) {
          if (error.code === '23505') return NextResponse.json({ received: true, duplicate: true })
          throw error
        }

        await supabase.from('order_items').insert(
          stockLines.map((l) => ({ order_id: order.id, variant_id: l.variantId, quantity: l.quantity }))
        )
        await decrementStock(stockLines)
      } else {
        console.warn('Order paid but Supabase is not configured — not recorded:', session.id)
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Webhook error:', err)
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 })
  }
}
