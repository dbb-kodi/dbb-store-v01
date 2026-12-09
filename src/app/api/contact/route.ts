// src/app/api/contact/route.ts
// Contact form → email to the DBB inbox via Resend.
import { NextResponse, type NextRequest } from 'next/server'
import { contactNotificationEmail } from '@/lib/email/templates'
import { normalizeEmail, rateLimited, clientIp } from '@/lib/email/guard'
import { site } from '@/config/site'

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: NextRequest) {
  if (rateLimited(`contact:${clientIp(request.headers)}`, 3)) {
    return NextResponse.json({ message: 'Too many messages. Try again in a minute.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }
  if (typeof body.company === 'string' && body.company.length > 0) return NextResponse.json({ ok: true })

  const name = clean(body.name, 120)
  const email = normalizeEmail(body.email)
  const subject = clean(body.subject, 60)
  const message = clean(body.message, 5000)
  if (!name || !email || message.length < 2) {
    return NextResponse.json({ message: 'Please fill in your name, email and message.' }, { status: 400 })
  }

  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) {
    return NextResponse.json(
      { message: `The form is offline right now — email us at ${site.contact.email}.` },
      { status: 503 }
    )
  }

  const { Resend } = await import('resend')
  const mail = contactNotificationEmail({ name, email, subject, message })
  const { error } = await new Resend(key).emails.send({
    from,
    to: process.env.CONTACT_INBOX || site.contact.email,
    replyTo: email,
    ...mail,
  })
  if (error) {
    console.error('Contact email failed', error)
    return NextResponse.json({ message: 'Could not send. Please email us directly.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
