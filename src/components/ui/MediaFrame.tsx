// src/components/ui/MediaFrame.tsx
// A reserved slot for official photography / film.
// With an asset: renders the image or a muted looping video.
// Without one: renders a quiet typographic frame at the same aspect ratio,
// so layouts don't shift when real media arrives.

import Image from 'next/image'
import type { ReactNode } from 'react'
import type { MediaAsset } from '@/config/media'

interface Props {
  asset: MediaAsset | null
  /** CSS aspect-ratio, e.g. "3 / 4". Or size it via className (aspect-*, h-full w-full). */
  aspect?: string
  sizes?: string
  priority?: boolean
  className?: string
  /** Typographic content shown while there's no asset. */
  children?: ReactNode
}

export function MediaFrame({ asset, aspect, sizes = '100vw', priority, className = '', children }: Props) {
  return (
    <div
      className={`relative overflow-hidden bg-dbb-surface ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      {asset?.type === 'video' ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={asset.src}
          poster={asset.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={asset.alt || undefined}
        />
      ) : asset?.type === 'image' ? (
        <Image src={asset.src} alt={asset.alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <div className="grain absolute inset-0 flex items-center justify-center">{children}</div>
      )}
    </div>
  )
}
