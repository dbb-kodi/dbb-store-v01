// src/middleware.ts
// Guards /admin with HTTP basic auth (user "admin", password ADMIN_PASSWORD).
// Without ADMIN_PASSWORD the admin is only reachable in local development.
import { NextResponse, type NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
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
  matcher: ['/admin', '/admin/:path*'],
}
