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

  // Business, Person & Location Info
  email?: string
  telephone?: string
  jobTitle?: string
  address?: {
    streetAddress?: string
    addressLocality?: string
    addressRegion?: string
    postalCode?: string
    addressCountry?: string
  }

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
