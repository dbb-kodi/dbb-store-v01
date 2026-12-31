'use client'
// src/components/admin/SiteSettingsForm.tsx
// Launch switch + per-section colour pickers. Edits preview live on this page (the admin
// uses the same palette) and in the sample panel; Save publishes them to the whole site.

import { useEffect, useMemo, useState, useTransition, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { saveSiteSettings } from '@/app/admin/settings/actions'
import {
  DEFAULT_THEME,
  THEME_GROUPS,
  THEME_KEYS,
  hexToChannels,
  normalizeHex,
  type ThemeColors,
  type ThemeKey,
} from '@/config/theme'

interface Props {
  initialOpen: boolean
  initialColors: ThemeColors
  canSave: boolean
}

const LAUNCH_OPTIONS = [
  {
    value: false,
    title: 'Signup page only',
    body: 'Visitors see the early-access page. Contact and the legal pages stay reachable; everything else redirects to it.',
  },
  {
    value: true,
    title: 'Full website',
    body: 'Home, the collection, About: the whole site. Purchases still follow NEXT_PUBLIC_STORE_LIVE.',
  },
]

export function SiteSettingsForm({ initialOpen, initialColors, canSave }: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [saved, setSaved] = useState({ open: initialOpen, colors: initialColors })
  const [open, setOpen] = useState(initialOpen)
  const [colors, setColors] = useState<ThemeColors>(initialColors)
  // What's typed in each hex box; only valid codes reach `colors`.
  const [drafts, setDrafts] = useState<Record<string, string>>(initialColors)

  const dirty = open !== saved.open || THEME_KEYS.some((k) => colors[k] !== saved.colors[k])
  const isDefault = useMemo(() => THEME_KEYS.every((k) => colors[k] === DEFAULT_THEME[k]), [colors])

  // Live preview: inline variables on <html> win over the saved palette in <head>.
  useEffect(() => {
    const root = document.documentElement
    THEME_KEYS.forEach((k) => root.style.setProperty(`--c-${k}`, hexToChannels(colors[k])))
  }, [colors])
  useEffect(() => {
    const root = document.documentElement
    return () => THEME_KEYS.forEach((k) => root.style.removeProperty(`--c-${k}`))
  }, [])

  function setColor(key: ThemeKey, value: string) {
    setDrafts((d) => ({ ...d, [key]: value }))
    const hex = normalizeHex(value)
    if (hex) setColors((c) => ({ ...c, [key]: hex }))
  }

  function resetColors(keys: readonly ThemeKey[]) {
    const next = Object.fromEntries(keys.map((k) => [k, DEFAULT_THEME[k]]))
    setColors((c) => ({ ...c, ...next }))
    setDrafts((d) => ({ ...d, ...next }))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const result = await saveSiteSettings({ siteOpen: open, colors })
      if (!result.ok) {
        toast.error(result.message)
        return
      }
      setSaved({ open, colors })
      toast.success(open ? 'Saved. The full website is live.' : 'Saved. Visitors see the signup page.')
      router.refresh()
    })
  }

  return (
    <form onSubmit={onSubmit} className="max-w-5xl">
      {/* ── Launch ── */}
      <fieldset className="border border-dbb-border p-6 sm:p-8 mb-10">
        <legend className="eyebrow px-2 -ml-2">Launch</legend>
        <h2 className="font-display text-3xl leading-none text-dbb-cream mb-6">What visitors see</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {LAUNCH_OPTIONS.map((o) => {
            const active = open === o.value
            return (
              <label
                key={o.title}
                className={`block cursor-pointer border p-5 transition-colors ${
                  active ? 'border-dbb-cream bg-dbb-elevated' : 'border-dbb-border hover:border-dbb-steel'
                }`}
              >
                <input type="radio" name="launch" className="sr-only" checked={active} onChange={() => setOpen(o.value)} />
                <span className="flex items-center gap-3">
                  <span className={`h-3 w-3 border ${active ? 'border-dbb-cream bg-dbb-cream' : 'border-dbb-steel'}`} aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-dbb-cream">{o.title}</span>
                  {saved.open === o.value && <span className="ml-auto eyebrow">Live now</span>}
                </span>
                <span className="mt-3 block font-body text-sm leading-relaxed text-dbb-ash">{o.body}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* ── Colours ── */}
      <fieldset className="border border-dbb-border p-6 sm:p-8 mb-10">
        <legend className="eyebrow px-2 -ml-2">Colours</legend>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl leading-none text-dbb-cream">Palette</h2>
            <p className="mt-3 font-body text-sm text-dbb-muted max-w-lg">
              Pick a colour or type a hex code (e.g. #1A1A1A). This page previews your changes as you go.
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetColors(THEME_KEYS)}
            disabled={isDefault}
            className="btn-outline !px-5 !py-3 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Reset all to default
          </button>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="flex flex-col gap-10">
            {THEME_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-dbb-cream">{group.title}</p>
                <p className="mt-1 mb-4 font-body text-xs text-dbb-muted">{group.note}</p>
                <ul className="divide-y divide-dbb-border border-y border-dbb-border">
                  {group.tokens.map((t) => {
                    const invalid = !normalizeHex(drafts[t.key])
                    const changed = colors[t.key] !== DEFAULT_THEME[t.key]
                    return (
                      <li key={t.key} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                        <div className="min-w-0 flex-1 basis-48">
                          <label htmlFor={`hex-${t.key}`} className="block font-body text-sm text-dbb-cream">{t.label}</label>
                          <p className="font-body text-xs text-dbb-muted">{t.hint}</p>
                        </div>
                        <input
                          type="color"
                          value={colors[t.key]}
                          onChange={(e) => setColor(t.key, e.target.value)}
                          aria-label={`${t.label} colour picker`}
                          className="h-10 w-10 shrink-0 cursor-pointer border border-dbb-border bg-transparent p-0.5"
                        />
                        <input
                          id={`hex-${t.key}`}
                          type="text"
                          value={drafts[t.key] ?? ''}
                          onChange={(e) => setColor(t.key, e.target.value)}
                          onBlur={() => setDrafts((d) => ({ ...d, [t.key]: colors[t.key] }))}
                          spellCheck={false}
                          maxLength={7}
                          aria-invalid={invalid}
                          className={`w-28 bg-transparent border px-3 py-2 font-mono text-xs uppercase text-dbb-cream focus:outline-none ${
                            invalid ? 'border-dbb-cream' : 'border-dbb-border focus:border-dbb-cream'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => resetColors([t.key])}
                          className={`w-16 text-left font-mono text-[10px] tracking-[0.2em] uppercase text-dbb-muted hover:text-dbb-cream ${changed ? '' : 'invisible'}`}
                          title={`Back to ${t.default}`}
                        >
                          Default
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <ThemePreview />
        </div>
      </fieldset>

      {/* ── Save ── */}
      <div className="sticky bottom-0 -mx-10 px-10 py-5 bg-dbb-black/95 border-t border-dbb-border flex flex-wrap items-center gap-6">
        <button type="submit" className="btn-primary" disabled={!canSave || !dirty || pending}>
          {pending ? 'Saving…' : 'Save changes'}
        </button>
        <p className="font-body text-xs text-dbb-muted">
          {!canSave ? 'Saving is off until Supabase is connected.' : dirty ? 'Unsaved changes.' : 'Everything is saved.'}
        </p>
      </div>
    </form>
  )
}

/** A miniature of the site's main surfaces, drawn with the live palette. */
function ThemePreview() {
  return (
    <div className="lg:sticky lg:top-10 self-start">
      <p className="eyebrow mb-3">Preview</p>
      <div className="border border-dbb-border bg-dbb-black">
        <p className="bg-dbb-accent text-dbb-on-accent h-7 flex items-center justify-center font-mono text-[9px] tracking-[0.3em] uppercase">
          Announcement bar
        </p>
        <div className="p-5">
          <p className="font-display text-2xl leading-none text-dbb-cream">DBB.</p>
          <p className="eyebrow mt-5">Chapter 001</p>
          <p className="mt-2 font-display text-4xl leading-[0.88] text-dbb-cream">The Decision.</p>
          <p className="mt-3 font-body text-sm text-dbb-ash">We were never meant to settle.</p>

          <div className="mt-5 bg-dbb-surface border border-dbb-border p-4">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-dbb-accent" aria-hidden="true" />
              Film 001
            </p>
            <p className="mt-2 font-display text-2xl leading-none text-dbb-cream">Nothing to lose.</p>
            <p className="mt-2 font-body text-xs text-dbb-muted">Fine print and hints.</p>
          </div>

          <div className="mt-3 bg-dbb-block p-4 text-center">
            <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-dbb-on-block/55">The Mentality</p>
            <p className="mt-2 font-display text-2xl leading-[0.9] text-dbb-on-block">Being broke was never the plan.</p>
          </div>

          <span className="btn-primary mt-5 w-full !py-3 pointer-events-none">Join the First Release</span>
        </div>
      </div>
    </div>
  )
}
