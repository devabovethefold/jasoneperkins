export interface SeoLocation {
  _type: 'SeoLocation'
  name: string
  telephone?: string
  email?: string
  address?: {
    streetAddress?: string
    addressLocality?: string
    addressRegion?: string
    postalCode?: string
    addressCountry?: string
  }
  geoCoordinates?: { latitude: number; longitude: number }
  officeHours?: { days: string[]; opens: string; closes: string }[]
  areaServed?: string[]
  reviews?: {
    author: string
    datePublished: string
    reviewRating: number
    reviewBody: string
    authorImage?: { asset: { url: string } }
  }[]
}
