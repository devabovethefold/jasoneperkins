import type { CustomImage } from '@interfaces/customImage'
import type { PortableTextBlock } from 'sanity'

export interface Section {
  _type: 'Section'
  title: string
  subTitle?: string
  body: PortableTextBlock[]
  images?: CustomImage[]
  role?: string
}
