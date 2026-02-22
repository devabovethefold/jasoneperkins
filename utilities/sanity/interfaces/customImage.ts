export interface CustomImage {
  _type: 'CustomImage'
  asset: {
    _id: string
    url?: string
    altText?: string
    metadata: {
      lqip: string
    }
  }
  altText?: string
  caption?: string
  cdnUrl?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  crop?: {
    top: number
    bottom: number
    left: number
    right: number
  }
}
