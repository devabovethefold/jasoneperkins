import type { CustomImage } from '@interfaces/customImage'

export interface Info {
  _type: 'Info'
  title: string
  subTitle?: string
  images?: CustomImage[]
  slug: {
    _type: 'slug'
    current: string
  }
  publishedDate: string
  updatedDate?: string
  author?: string
}
