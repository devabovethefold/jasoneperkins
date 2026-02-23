import type { CustomImage } from '@interfaces/customImage'
import type { Socials } from '@interfaces/social'

export interface Identity {
  name: string
  logo: CustomImage
  email: string
  phone: string
  address: string
  officeHours: string
  socials: Socials
}
