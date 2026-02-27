import type { SeoPerson } from './seoPerson'
import type { SeoService } from './seoService'
import type { SeoLocation } from './seoLocation'
import type { SeoFaq } from './seoFaq'
import type { SeoReview } from './seoReview'
import type { SeoEvent } from './seoEvent'
import type { SeoProject } from './seoProject'
import type { SeoJob } from './seoJob'
import type { SeoProduct } from './seoProduct'

export interface SEO {
  _type: 'Seo'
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
    | SeoPerson
    | SeoService
    | SeoLocation
    | SeoFaq
    | SeoReview
    | SeoEvent
    | SeoProject
    | SeoJob
    | SeoProduct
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
