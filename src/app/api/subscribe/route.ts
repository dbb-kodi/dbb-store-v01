// src/app/api/subscribe/route.ts
// Early-access signup.
//  1. Stores the address — Supabase `subscribers` table and/or a Resend Audience.
//  2. Sends the branded confirmation email via Resend (first signup only).
// Needs at least one store configured; see .env.example.

import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { earlyAccessEmail } from '@/lib/email/templates'
import { normalizeEmail, rateLimited, clientIp } from '@/lib/email/guard'
import { site } from '@/config/site'

export async function POST(request: NextRequest) {
  if (rateLimited(`subscribe:${clientIp(request.headers)}`)) {
    return NextResponse.json({ message: 'Too many attempts. Try again in a minute.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot — real visitors never see or fill this field.
  if (typeof body.company === 'string' && body.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const email = normalizeEmail(body.email)
  if (!email) {
    return NextResponse.json({ message: 'Enter a valid email address.' }, { status: 400 })
  }
  const source = typeof body.source === 'string' ? body.source.slice(0, 40) : 'site'

  const supabase = createAdminClient()
  const resendKey = process.env.RESEND_API_KEY
  const audienceId = process.env.RESEND_AUDIENCE_ID
  const from = process.env.RESEND_FROM_EMAIL

  if (!supabase && !(resendKey && audienceId)) {
    console.error('Subscribe: no subscriber store configured (Supabase or RESEND_AUDIENCE_ID).')
    return NextResponse.json(
      { message: 'Early access opens shortly. Please try again soon.' },
      { status: 503 }
    )
  }

  let isNew = true
  let stored = false

  if (supabase) {
    const { data, error } = await supabase
      .from('subscribers')
      .upsert({ email, source }, { onConflict: 'email', ignoreDuplicates: true })
      .select('id')
    if (error) {
      console.error('Subscribe: Supabase insert failed', error)
    } else {
      stored = true
      // ignoreDuplicates returns no row when the email already exists.
      isNew = Array.isArray(data) && data.length > 0
    }
  }

  const { Resend } = resendKey ? await import('resend') : { Resend: null }
  const resend = Resend && resendKey ? new Resend(resendKey) : null

  if (resend && audienceId) {
    const { error } = await resend.contacts.create({ audienceId, email, unsubscribed: false })
    if (error) console.error('Subscribe: Resend audience add failed', error)
    else stored = true
  }

  if (!stored) {
    return NextResponse.json({ message: 'Something went wrong. Please try again.' }, { status: 500 })
  }

  if (resend && from && isNew) {
    const { subject, html, text } = earlyAccessEmail()
    const { error } = await resend.emails.send({
      from,
      to: email,
      subject,
      html,
      text,
      replyTo: site.contact.email,
      headers: { 'List-Unsubscribe': `<mailto:${site.contact.email}?subject=unsubscribe>` },
    })
    if (error) console.error('Subscribe: confirmation email failed', error)
  }

  return NextResponse.json({ ok: true, alreadySubscribed: !isNew })
}
