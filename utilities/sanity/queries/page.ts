import { fetchGraphQL } from '@sanity/services'
import type { PageInterface as Page } from '../registry'

export const page = `
  query GetPage($slug: String!) {
    allPage(where: { info: { slug: { current: { eq: $slug } } } }) {
      _id
      _type
      info {
        _type
        title
        subTitle
        images {
          _type
          asset {
            _id
            url
            altText
            metadata { lqip }
          }
          altText
          caption
          cdnUrl
        }
        slug {
          _type
          current
        }
        publishedDate
        updatedDate
        author
      }
      content {
        ... on Section {
          _type
          title
          subTitle
          body: bodyRaw
          images {
            _type
            asset {
              _id
              url
              altText
              metadata { lqip }
            }
            altText
            caption
            cdnUrl
          }
          role
        }
      }
      seo {
        _type
        metaTitle
        metaDescription
        breadcrumbsTitle
        canonicalUrl
        noIndex
        noFollow
        schemaType
      }
    }
  }
`

export async function fetchPage(slug: string): Promise<Page> {
  try {
    const data = await fetchGraphQL<{ allPage: Page[] }>(page, { slug })
    const pageData = data?.allPage?.[0]

    if (!pageData) {
      console.warn(`No page found for slug: ${slug}`)
      return {
        _type: 'Page',
        info: {
          _type: 'Info',
          title: 'Page Not Found',
          subTitle: 'The page you are looking for does not exist.',
          slug: {
            _type: 'slug',
            current: slug || '404'
          },
          publishedDate: new Date().toISOString(),
          author: 'ECLC Staff'
        },
        content: [],
        seo: {
          _type: 'seo',
          metaTitle: 'Page Not Found',
          metaDescription: 'The page you are looking for does not exist.',
          breadcrumbsTitle: 'Page Not Found',
          canonicalUrl: '',
          noIndex: false,
          noFollow: false,
          schemaType: 'WebPage'
        }
      }
    }

    return pageData
  } catch (error) {
    console.error(`Error fetching page for slug: ${slug}`, error)
    throw error
  }
}
