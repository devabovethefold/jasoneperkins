import type { CustomImage } from '@interfaces/customImage'
import type { Socials } from '@interfaces/social'
import type { SeoLocation } from '@interfaces/seoLocation'

export interface Identity {
  _type: 'identity'
  name: string
  shortName?: string
  logo: CustomImage
  mainLocation?: SeoLocation
  otherLocations?: SeoLocation[]
  email?: string
  socials: Socials
}
