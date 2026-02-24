import { fetchGraphQL } from '@sanity/services'
import type { IdentityInterface as Identity } from '../registry'

export const identity = `
  query GetIdentity {
    allIdentity {
      _id
      _type
      name
      logo {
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
      email
      phone
      address
      officeHours {
        days
        opens
        closes
      }
      socials {
        _type
        bluesky
        facebook
        github
        googleMaps
        instagram
        linkedin
        pinterest
        threads
        tiktok
        twitter
        youtube
      }
      areaServed
      priceRange
      reviews {
        author
        datePublished
        reviewRating
        reviewBody
        authorImage { asset { url } }
      }
    }
  }
`

export async function fetchIdentity(): Promise<Identity> {
  try {
    const data = await fetchGraphQL<{ allIdentity: Identity[] }>(identity)
    const identityData = data?.allIdentity?.[0]

    if (!identityData) {
      console.warn('No identity found')
      return {
        _type: 'Identity',
        name: 'Business Name',
        logo: {
          _type: 'CustomImage',
          asset: {
            _id: '',
            url: '',
            altText: '',
            metadata: { lqip: '' }
          },
          altText: '',
          caption: '',
          cdnUrl: ''
        },
        email: 'info@email.org',
        phone: '555-555-5555',
        address: '123 Main St, Anytown, USA',
        officeHours: [
          {
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '17:30'
          }
        ],
        socials: {
          bluesky: '',
          facebook: '',
          github: '',
          googleMaps: '',
          instagram: '',
          linkedin: '',
          pinterest: '',
          threads: '',
          tiktok: '',
          twitter: '',
          youtube: ''
        },
        areaServed: [],
        priceRange: ''
      }
    }

    return identityData
  } catch (error) {
    console.error('Error fetching identity', error)
    throw error
  }
}
