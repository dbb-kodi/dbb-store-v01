// src/middleware.ts
// 1. /admin — HTTP basic auth (user "admin", password ADMIN_PASSWORD).
//    Without ADMIN_PASSWORD the admin is only reachable in local development.
// 2. Closed mode — until NEXT_PUBLIC_SITE_OPEN=true, "/" serves the signup page
//    and every other page except the legal/contact pages redirects to it.
//    Team preview: ?preview=<SITE_PREVIEW_KEY> sets a cookie; ?preview=off clears it.
import { NextResponse, type NextRequest } from 'next/server'
import { siteOpen, PAGES_OPEN_WHILE_CLOSED } from '@/config/site'

const PREVIEW_COOKIE = 'dbb_preview'
const PREVIEW_UI_COOKIE = 'dbb_preview_ui' // readable by the navbar; grants nothing on its own

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (pathname === '/admin' || pathname.startsWith('/admin/')) return adminGuard(request)

  if (siteOpen) {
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
  const password = process.env.ADMIN_PASSWORD
  if (!password) {
    if (process.env.NODE_ENV === 'development') return NextResponse.next()
    return new NextResponse('Not found', { status: 404 })
  }

  const header = request.headers.get('authorization') ?? ''
  if (header.startsWith('Basic ')) {
    const [user, pass] = atob(header.slice(6)).split(':')
    if (user === 'admin' && pass === password) return NextResponse.next()
  }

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
