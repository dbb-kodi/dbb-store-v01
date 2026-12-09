// src/app/(site)/contact/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/marketing/ContactForm'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact DBB — orders, press and collaboration. ${site.contact.email}`,
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  const channels = [
    { label: 'General', value: site.contact.email, href: `mailto:${site.contact.email}` },
    { label: 'Orders & Returns', value: site.contact.supportEmail, href: `mailto:${site.contact.supportEmail}` },
    { label: 'Instagram', value: site.social.instagram.handle, href: site.social.instagram.url },
    { label: 'TikTok', value: site.social.tiktok.handle, href: site.social.tiktok.url },
  ]

  return (
    <section className="frame pt-16 sm:pt-24 pb-28 sm:pb-40">
      <p className="eyebrow mb-8">Contact</p>
      <h1 className="font-display text-[clamp(4rem,12vw,11rem)] leading-[0.8] text-dbb-cream mb-20">Talk to us.</h1>

      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <dl className="flex flex-col gap-8">
            {channels.map((c) => (
              <div key={c.label}>
                <dt className="eyebrow mb-2">{c.label}</dt>
                <dd>
                  <a
                    href={c.href}
                    {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="font-body text-lg text-dbb-cream hover:text-dbb-ash transition-colors break-all"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="font-body text-sm text-dbb-muted mt-10 leading-relaxed">
            We reply {site.contact.responseTime}. For order questions, see{' '}
            <Link href="/shipping-returns" className="text-dbb-ash underline underline-offset-4 decoration-dbb-crimson">Shipping &amp; Returns</Link>{' '}
            first.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
