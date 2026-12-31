// src/app/(site)/layout.tsx — public storefront shell
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { resolveSiteOpen, storeLive } from '@/config/site'
import { getSettings } from '@/lib/settings'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const siteOpen = resolveSiteOpen((await getSettings())?.siteOpen)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-dbb-cream focus:text-dbb-black focus:px-4 focus:py-2 font-mono text-xs">
        Skip to content
      </a>
      <Navbar siteOpen={siteOpen} />
      {storeLive && <CartDrawer />}
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
