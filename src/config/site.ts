// src/config/site.ts
// Single source of truth for brand copy, links and launch switches.
// Edit here — every page, the footer, SEO metadata and emails read from this file.

export const site = {
  name: 'DBB',
  legalName: 'DBB Clothing',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dbbclothing.com').replace(/\/$/, ''),
  domainLabel: 'dbbclothing.com',
  description:
    'DBB — The Decision. Everything changes when you decide. For those who know there’s more.',

  collection: {
    name: 'THE DECISION',
    tagline: 'Everything changes when you decide.',
  },

  // The chapter number and the "Available Balance" on the signup page.
  // Both move as the brand grows: bump them here.
  chapter: '001',
  balance: '$0.35',

  announcement: 'THE DECISION — COMING SOON',

  contact: {
    email: 'hello@dbbclothing.com',
    supportEmail: 'support@dbbclothing.com',
    responseTime: 'within 48 hours, Monday to Friday',
  },

  social: {
    instagram: { label: 'Instagram', handle: '@dbb_wxrld', url: 'https://www.instagram.com/dbb_wxrld' },
    tiktok: { label: 'TikTok', handle: '@dbb.world', url: 'https://www.tiktok.com/@dbb.world' },
  },
} as const

/**
 * The site is CLOSED to a single early-access signup page until it is opened with the
 * switch in /admin/settings. NEXT_PUBLIC_SITE_OPEN=true is the fallback default, used
 * until that switch has been saved once (or when Supabase is not configured). While closed, only the pages below stay reachable;
 * everything else redirects to the signup page. Team preview: visit any URL
 * with ?preview=<SITE_PREVIEW_KEY> (and ?preview=off to leave).
 */
export const siteOpen = process.env.NEXT_PUBLIC_SITE_OPEN === 'true'

/** The effective open/closed state: the admin switch when set, else the env default. */
export function resolveSiteOpen(saved: boolean | null | undefined): boolean {
  return saved ?? siteOpen
}
export const PAGES_OPEN_WHILE_CLOSED = ['/', '/privacy', '/terms', '/contact', '/shipping-returns']

/**
 * Purchases stay OFF until NEXT_PUBLIC_STORE_LIVE=true is set in the environment.
 * While off: prices, cart and checkout are hidden, product pages read "Coming Soon",
 * and the checkout API refuses to create Stripe sessions.
 */
export const storeLive = process.env.NEXT_PUBLIC_STORE_LIVE === 'true'
