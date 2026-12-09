// src/lib/analytics.ts
// Thin wrapper so components can fire events without caring which tags are installed.

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ''

/** Early-access signup → GA4 `sign_up` + Meta `Lead`. */
export function trackSignup(source: string) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'sign_up', { method: 'early_access', source })
  window.fbq?.('track', 'Lead', { content_name: 'early_access', source })
}

export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', name, params)
  window.fbq?.('trackCustom', name, params)
}
