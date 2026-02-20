export interface SEO {
  _type: 'seo'
  metaTitle: string
  metaDescription: string
  breadcrumbsTitle?: string
  canonicalUrl?: string
  noIndex: boolean
  noFollow: boolean
  schemaType: string
}
