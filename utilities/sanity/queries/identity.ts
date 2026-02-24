import { fetchGraphQL } from '@sanity/services'
import type { IdentityInterface as Identity } from '../registry'

export const identity = `
  query GetIdentity {
    allIdentity {
      _id
      _type
      name
      shortName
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
      mainLocation {
        _type
        name
        telephone
        email
        address {
          streetAddress
          addressLocality
          addressRegion
          postalCode
          addressCountry
        }
        geoCoordinates {
          latitude
          longitude
        }
        officeHours {
          days
          opens
          closes
        }
        areaServed
        reviews {
          author
          datePublished
          reviewRating
          reviewBody
          authorImage { asset { url } }
        }
      }
      otherLocations {
        _type
        name
        telephone
        email
        address {
          streetAddress
          addressLocality
          addressRegion
          postalCode
          addressCountry
        }
        geoCoordinates {
          latitude
          longitude
        }
        officeHours {
          days
          opens
          closes
        }
        areaServed
      }
      email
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
        _type: 'identity',
        name: 'Business Name',
        logo: {
          _type: 'customImage',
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
        mainLocation: {
          _type: 'seoLocation',
          name: 'Main Office',
          telephone: '555-555-5555',
          email: 'info@email.org',
          address: {
            streetAddress: '123 Main St',
            addressLocality: 'Anytown',
            addressRegion: 'ST',
            postalCode: '12345',
            addressCountry: 'USA'
          },
          officeHours: [
            {
              days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '08:00',
              closes: '17:30'
            }
          ]
        },
        email: 'info@email.org',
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
        }
      }
    }

    return identityData
  } catch (error) {
    console.error('Error fetching identity', error)
    throw error
  }
}
