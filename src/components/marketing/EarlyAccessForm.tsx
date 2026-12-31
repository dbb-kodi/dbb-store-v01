'use client'
// src/components/marketing/EarlyAccessForm.tsx

import { useId, useState, type FormEvent } from 'react'
import { trackSignup } from '@/lib/analytics'

type Status = 'idle' | 'loading' | 'done' | 'error'

interface Props {
  source: string
  /** "dark" sits on obsidian; "light" sits on a highlight block. */
  tone?: 'dark' | 'light'
  /** Input above a full-width button, centred — used on the signup page. */
  stacked?: boolean
  placeholder?: string
  /** Submit button label. */
  cta?: string
  className?: string
}

export function EarlyAccessForm({ source, tone = 'dark', stacked = false, placeholder = 'Email address', cta = 'Get Early Access', className = '' }: Props) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const light = tone === 'light'

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    setMessage('')
    const company = (new FormData(e.currentTarget).get('company') as string) || ''
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source, company }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.')
      setStatus('done')
      setMessage(data.alreadySubscribed ? 'You’re already on the list. We’ll be in touch.' : 'You’re on the list. Check your inbox.')
      if (!data.alreadySubscribed) trackSignup(source)
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  if (status === 'done') {
    return (
      <div className={`${stacked ? 'text-center' : ''} ${className}`} role="status" aria-live="polite">
        <p className={`font-mono text-[11px] tracking-[0.28em] uppercase ${light ? 'text-dbb-on-block/55' : 'text-dbb-steel'}`}>
          Early Access — Confirmed
        </p>
        <p className={`font-display text-3xl sm:text-4xl mt-3 leading-none ${light ? 'text-dbb-on-block' : 'text-dbb-cream'}`}>
          {message}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={className} noValidate>
      <div className={stacked ? 'flex flex-col gap-3' : 'flex flex-col sm:flex-row gap-3 sm:gap-0'}>
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === 'error'}
          aria-describedby={`${id}-msg`}
          className={`flex-1 min-w-0 bg-transparent border px-5 font-body focus:outline-none transition-colors ${
            light
              ? 'border-dbb-on-block/25 text-dbb-on-block placeholder:text-dbb-on-block/45 focus:border-dbb-on-block'
              : 'border-dbb-cream/25 text-dbb-cream placeholder:text-dbb-muted focus:border-dbb-cream'
          } ${stacked ? 'py-[1.1rem] text-base' : 'py-4 text-[15px] sm:border-r-0'}`}
        />
        {/* Honeypot */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={status === 'loading'} className={`btn-primary whitespace-nowrap ${stacked ? 'w-full !py-[1.15rem]' : ''}`}>
          {status === 'loading' ? 'Securing…' : cta}
        </button>
      </div>
      <p
        id={`${id}-msg`}
        aria-live="polite"
        className={`mt-3 min-h-[1.25rem] ${stacked ? 'text-center' : ''} font-mono text-[11px] tracking-[0.12em] ${
          status === 'error' ? (light ? 'text-dbb-on-block' : 'text-dbb-ash') : light ? 'text-dbb-on-block/55' : 'text-dbb-muted'
        }`}
      >
        {message || 'First access. No noise. Unsubscribe anytime.'}
      </p>
    </form>
  )
}
