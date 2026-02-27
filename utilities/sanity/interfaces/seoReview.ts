export interface SeoReview {
  _type: 'SeoReview'
  author: string
  reviewRating: number
  reviewBody: string
  itemReviewed?: string
  datePublished?: string
}
