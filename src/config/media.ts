export interface MediaAsset {
  src: string
  type: 'image' | 'video'
  /** Still frame shown before a video loads. Strongly recommended for videos. */
  poster?: string
  alt: string
}

function still(name: string, alt: string) {
  return { type: 'image', src: '/images/decision/' + name + '.webp', alt } as const
}

export const campaign = {
  backDetail: still('back-detail', 'Red DBB embroidery on the back of the black Decision Pants'),
  backFit: still('back-fit', 'Back view of the relaxed fit and stripe running down the leg'),
  whitePuffer: still('white-puffer', 'White puffer paired with black Decision Pants and red thigh lettering'),
  pair: still('pair', 'Two looks with Decision Pants, white tees and a red bag'),
  sideStripe: still('side-stripe', 'Curved white and red stripes along the folded leg of the pants'),
  floor: still('floor', 'Model in a white jacket and Decision Pants lying across the laundromat floor'),
  duo: still('duo', 'Two models crouching in front of the washing machines in Decision Pants'),
  laundromat: still('laundromat', 'Two models in striped Decision Pants beside a red bag and a small tricycle'),
  cart: still('cart', 'Two members of the DBB campaign crew with a laundry cart'),
  portrait: still('portrait', 'One model in the laundry cart and another standing behind it'),
  afterHours: still('after-hours', 'Model seated on the tiled floor beside a red bag'),
  obsidian: still('obsidian', 'Low-angle view of black Decision Pants with striped panels and a red jacket'),
}

export const media = {
  hero: campaign.duo,
  drop: campaign.obsidian,
  teaser: campaign.floor,
  about: campaign.cart,
}

export const decisionGallery = [
  media.drop,
  campaign.backFit,
  campaign.sideStripe,
  campaign.backDetail,
  campaign.whitePuffer,
  campaign.pair,
]
