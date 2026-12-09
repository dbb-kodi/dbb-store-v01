'use client'
// src/components/marketing/ContactForm.tsx

import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'done' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setError('')
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.message || 'Could not send. Please try again.')
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Could not send. Please try again.')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="border border-dbb-border p-8">
        <p className="eyebrow mb-3">Received</p>
        <p className="font-display text-4xl leading-none text-dbb-cream">Message sent.</p>
        <p className="font-body text-sm text-dbb-ash mt-4">We reply within 48 hours, Monday to Friday.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Name</label>
          <input id="c-name" name="name" type="text" required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="c-email" className="field-label">Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="field-label">Subject</label>
        <select id="c-subject" name="subject" className="field appearance-none" defaultValue="General">
          <option>General</option>
          <option>Orders &amp; Shipping</option>
          <option>Returns</option>
          <option>Press</option>
          <option>Collaboration</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">Message</label>
        <textarea id="c-message" name="message" required rows={6} className="field resize-none" />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <button type="submit" disabled={status === 'loading'} className="btn-primary">
          {status === 'loading' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'error' && (
          <p role="alert" className="font-mono text-[11px] tracking-[0.1em] text-dbb-ash">{error}</p>
        )}
      </div>
    </form>
  )
}
