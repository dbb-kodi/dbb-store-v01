// src/app/not-found.tsx — global 404 (renders outside the (site) layout, so it brings its own shell)
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { resolveSiteOpen } from '@/config/site'
import { getSettings } from '@/lib/settings'

export default async function NotFound() {
  const siteOpen = resolveSiteOpen((await getSettings())?.siteOpen)

  return (
    <>
      <Navbar siteOpen={siteOpen} />
      <main id="main" className="frame min-h-[70vh] flex flex-col justify-center py-24">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.84] text-dbb-cream">Wrong turn.</h1>
        <Link href="/" className="link-line mt-10 self-start">Return home</Link>
      </main>
      <Footer />
    </>
  )
}
