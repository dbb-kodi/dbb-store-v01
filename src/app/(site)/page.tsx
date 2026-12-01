// src/app/(site)/page.tsx — Home
import { Hero } from '@/components/home/Hero'
import { CollectionPreview } from '@/components/home/CollectionPreview'
import { Teaser } from '@/components/home/Teaser'
import { Manifesto } from '@/components/home/Manifesto'
import { EarlyAccess } from '@/components/home/EarlyAccess'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionPreview />
      <Teaser />
      <Manifesto />
      <EarlyAccess />
    </>
  )
}
