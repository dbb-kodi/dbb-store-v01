// src/middleware.ts
// 1. /admin — HTTP basic auth (user "admin", password ADMIN_PASSWORD).
//    Without ADMIN_PASSWORD the admin is only reachable in local development (see lib/admin-auth).
// 2. Closed mode — while the site is closed, "/" serves the signup page and every
//    other page except the legal/contact pages redirects to it. Open/closed is the
//    switch in /admin/settings (Supabase), falling back to NEXT_PUBLIC_SITE_OPEN.
//    Team preview: ?preview=<SITE_PREVIEW_KEY> sets a cookie; ?preview=off clears it.
import { NextResponse, type NextRequest } from 'next/server'
import { siteOpen as siteOpenDefault, resolveSiteOpen, PAGES_OPEN_WHILE_CLOSED } from '@/config/site'
import { adminAccess } from '@/lib/admin-auth'
import { readSettings } from '@/lib/settings'

const PREVIEW_COOKIE = 'dbb_preview'
const PREVIEW_UI_COOKIE = 'dbb_preview_ui' // readable by the navbar; grants nothing on its own

// The admin switch, cached per instance so most requests skip the lookup.
const OPEN_TTL_MS = 15_000
let openCache: { at: number; open: boolean } | null = null

async function isSiteOpen(): Promise<boolean> {
  if (openCache && Date.now() - openCache.at < OPEN_TTL_MS) return openCache.open
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 1500)
  const settings = await readSettings({ cache: 'no-store', signal: controller.signal })
  clearTimeout(timer)
  // Lookup failed: keep the last known answer rather than flipping to the default.
  const open = settings ? resolveSiteOpen(settings.siteOpen) : (openCache?.open ?? siteOpenDefault)
  openCache = { at: Date.now(), open }
  return open
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (pathname === '/admin' || pathname.startsWith('/admin/')) return adminGuard(request)

  if (await isSiteOpen()) {
    return pathname === '/coming-soon' ? NextResponse.redirect(new URL('/', request.url)) : NextResponse.next()
  }

  // ── Closed mode ──
  const previewKey = process.env.SITE_PREVIEW_KEY
  const previewParam = searchParams.get('preview')

  if (previewKey && previewParam !== null) {
    const clean = request.nextUrl.clone()
    clean.searchParams.delete('preview')
    const res = NextResponse.redirect(clean)
    if (previewParam === previewKey) {
      const opts = { path: '/', sameSite: 'lax' as const, secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 30 }
      res.cookies.set(PREVIEW_COOKIE, previewKey, { ...opts, httpOnly: true })
      res.cookies.set(PREVIEW_UI_COOKIE, '1', opts)
    } else {
      res.cookies.delete(PREVIEW_COOKIE)
      res.cookies.delete(PREVIEW_UI_COOKIE)
    }
    return res
  }

  if (previewKey && request.cookies.get(PREVIEW_COOKIE)?.value === previewKey) return NextResponse.next()

  if (pathname === '/') return NextResponse.rewrite(new URL('/coming-soon', request.url))
  if (PAGES_OPEN_WHILE_CLOSED.includes(pathname)) return NextResponse.next()
  return NextResponse.redirect(new URL('/', request.url))
}

function adminGuard(request: NextRequest) {
  const access = adminAccess(request.headers.get('authorization'))
  if (access === 'ok') return NextResponse.next()
  if (access === 'disabled') return new NextResponse('Not found', { status: 404 })
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="DBB Admin"' },
  })
}

export const config = {
  // Every page route; skips Next internals, API routes and files with an extension
  // (icons, OG image, robots.txt, sitemap.xml, /media/*).
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
}
