// src/lib/admin-auth.ts
// HTTP basic auth for /admin (user "admin", password ADMIN_PASSWORD). Shared by the
// middleware and by server actions, which must check again on their own.
// Without ADMIN_PASSWORD the admin is only reachable in local development.

export type AdminAccess = 'ok' | 'denied' | 'disabled'

export function adminAccess(authorization: string | null): AdminAccess {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return process.env.NODE_ENV === 'development' ? 'ok' : 'disabled'

  if (authorization?.startsWith('Basic ')) {
    try {
      const decoded = atob(authorization.slice(6))
      const sep = decoded.indexOf(':')
      if (sep !== -1 && decoded.slice(0, sep) === 'admin' && decoded.slice(sep + 1) === password) return 'ok'
    } catch {
      // Malformed base64 — treat as denied.
    }
  }
  return 'denied'
}
