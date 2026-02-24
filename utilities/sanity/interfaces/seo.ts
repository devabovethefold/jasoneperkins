export interface SEO {
  _type: 'seo'
  metaTitle: string
  metaDescription: string
  breadcrumbsTitle?: string
  canonicalUrl?: string
  noIndex: boolean
  noFollow: boolean
  schemaType: string

  // Shared schema attributes
  authorName?: string
  datePublished?: string
  reviewRating?: number

  // Page Entities (Graph JSON-LD)
  pageEntities?: Array<
    | {
        _type: 'seoPerson'
        name: string
        jobTitle?: string
        description?: string
        image?: { asset: { url: string } }
        sameAs?: string[]
        knowsAbout?: string[]
        worksFor?: string
        awards?: string[]
      }
    | {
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
    | {
        _type: 'seoLocation'
        name: string
        telephone?: string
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
  >

  // Product, Job & Offer Info
  price?: number
  priceCurrency?: string
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder'
  employmentType?:
    | 'FULL_TIME'
    | 'PART_TIME'
    | 'CONTRACTOR'
    | 'TEMPORARY'
    | 'INTERN'
  hiringOrganization?: string

  // Media & Creative works
  isbn?: string
  operatingSystem?: string
  duration?: string
  contentUrl?: string
  claimReviewed?: string

  // Structured Lists
  schemaBreadcrumbs?: { name?: string; item?: string }[]
  faqItems?: { question?: string; answer?: string }[]
  qaItems?: {
    question?: string
    upvoteCount?: number
    acceptedAnswer?: string
  }[]
  recipeIngredients?: string[]
  recipeInstructions?: { name?: string; text?: string }[]
  howToSteps?: { name?: string; text?: string }[]
  speakableSelectors?: string[]
  itemListElements?: { name?: string; url?: string }[]
}
