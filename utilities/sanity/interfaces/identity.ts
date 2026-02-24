import type { CustomImage } from '@interfaces/customImage'
import type { Socials } from '@interfaces/social'

export interface Identity {
  _type: 'Identity'
  name: string
  shortName?: string
  logo: CustomImage
  email: string
  phone: string
  address: string
  officeHours?: {
    days?: string[]
    opens?: string
    closes?: string
  }[]
  socials: Socials
  areaServed?: string[]
  priceRange?: string
  reviews?: {
    author: string
    datePublished: string
    reviewRating: number
    reviewBody: string
    authorImage?: { asset: { url: string } }
  }[]
}
