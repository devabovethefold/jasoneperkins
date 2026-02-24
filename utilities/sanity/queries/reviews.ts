import { fetchGraphQL } from '@sanity/services'

export const reviewFragment = `
  author
  datePublished
  reviewRating
  reviewBody
  authorImage {
    asset {
      url
    }
  }
`

export const allReviews = `
  query GetAllReviews {
    allReview(sort: { datePublished: DESC }) {
      ${reviewFragment}
      itemReviewed {
        ... on SeoService { name }
        ... on SeoLocation { name }
      }
    }
  }
`

export async function fetchAllReviews() {
  const data = await fetchGraphQL<{ allReview: any[] }>(allReviews)
  return data?.allReview || []
}
