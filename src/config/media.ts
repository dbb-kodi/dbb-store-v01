// src/config/media.ts
// Reserved slots for official photography and campaign film.
// Leave a value as null and the site renders a typographic frame instead.
// When assets are ready, drop the files in /public/media (or a CDN) and set the paths here.

export interface MediaAsset {
  src: string
  type: 'image' | 'video'
  /** Still frame shown before a video loads. Strongly recommended for videos. */
  poster?: string
  alt: string
}

export const media: {
  hero: MediaAsset | null
  drop: MediaAsset | null
  teaser: MediaAsset | null
  about: MediaAsset | null
} = {
  // Full-bleed hero behind "WE WERE NEVER MEANT TO SETTLE." e.g. { src: '/media/hero.mp4', type: 'video', poster: '/media/hero.jpg', alt: '' }
  hero: null,
  // First drop — the pants. Shown on the signup page and home page. e.g. { src: '/media/pants.jpg', type: 'image', alt: 'DBB Decision Pants' }
  drop: null,
  // "NOTHING TO LOSE." — Film 001. Shown in a 2.39:1 cinematic frame inside the film card.
  teaser: null,
  // Editorial image on the About page.
  about: null,
}
