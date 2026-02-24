export interface SeoReview {
  _type: 'seoReview'
  author: string
  reviewRating: number
  reviewBody: string
  itemReviewed?: string
  datePublished?: string
}
