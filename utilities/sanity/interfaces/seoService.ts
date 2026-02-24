export interface SeoService {
  _type: 'seoService'
  name: string
  description?: string
  priceRange?: string
  image?: { asset: { url: string } }
  serviceType?: string
  areaServed?: string[]
  aggregateRating?: { ratingValue: number; reviewCount: number }
  reviews?: {
    author: string
    datePublished: string
    reviewRating: number
    reviewBody: string
    authorImage?: { asset: { url: string } }
  }[]
}
