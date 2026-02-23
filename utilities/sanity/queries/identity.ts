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
      officeHours
      socials {
        _type
        facebook
        instagram
        twitter
        linkedin
        youtube
        tiktok
        pinterest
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
        officeHours: 'Mon-Fri: 8:00 AM - 5:30 PM',
        socials: {
          facebook: '',
          instagram: '',
          twitter: '',
          linkedin: '',
          youtube: '',
          tiktok: '',
          pinterest: ''
        }
      }
    }

    return identityData
  } catch (error) {
    console.error('Error fetching identity', error)
    throw error
  }
}
