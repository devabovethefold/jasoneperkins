import type {
  Thing,
  WithContext,
  LocalBusiness,
  Organization,
  Article,
  BlogPosting,
  Person,
  Product,
  FAQPage,
  QAPage,
  Recipe,
  HowTo,
  BreadcrumbList,
  JobPosting,
  Event,
  Course,
  SoftwareApplication,
  Book,
  VideoObject,
  PodcastEpisode,
  MusicRecording,
  ClaimReview,
  ItemList,
  AboutPage,
  ContactPage,
  ProfilePage,
  CollectionPage,
  WebPage,
  School
} from 'schema-dts'
import type { SEO } from '../sanity/interfaces/seo'
import type { Identity } from '../sanity/interfaces/identity'

// Helper to generate the correct schema context for each referenced entity
function buildEntity(entityData: any): any {
  if (!entityData) return null

  const baseId = 'https://site-foundation.com'
  const slugifiedName = entityData.name?.replace(/\s+/g, '-').toLowerCase()
  const entityId = `${baseId}/#${slugifiedName}`

  switch (entityData._type) {
    case 'seoPerson':
      return {
        '@type': 'Person',
        '@id': entityId,
        name: entityData.name,
        jobTitle: entityData.jobTitle,
        description: entityData.description,
        image: entityData.image?.asset?.url,
        sameAs: entityData.sameAs,
        knowsAbout: entityData.knowsAbout,
        worksFor: entityData.worksFor
          ? { '@type': 'Organization', name: entityData.worksFor }
          : undefined,
        award: entityData.awards
      }
    case 'seoService':
      return {
        '@type': 'Service',
        '@id': entityId,
        name: entityData.name,
        description: entityData.description,
        image: entityData.image?.asset?.url,
        serviceType: entityData.serviceType,
        areaServed: entityData.areaServed?.map((area: string) => ({
          '@type': 'Place',
          name: area
        })),
        aggregateRating:
          entityData.reviews?.length > 0
            ? {
                '@type': 'AggregateRating',
                ratingValue: (
                  entityData.reviews.reduce(
                    (acc: number, r: any) => acc + r.reviewRating,
                    0
                  ) / entityData.reviews.length
                ).toFixed(1),
                reviewCount: entityData.reviews.length,
                bestRating: 5
              }
            : entityData.aggregateRating
              ? {
                  '@type': 'AggregateRating',
                  ratingValue: entityData.aggregateRating.ratingValue,
                  reviewCount: entityData.aggregateRating.reviewCount,
                  bestRating: 5
                }
              : undefined,
        review: entityData.reviews?.map((r: any) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.author },
          datePublished: r.datePublished,
          reviewBody: r.reviewBody,
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.reviewRating,
            bestRating: 5
          }
        })),
        offers: entityData.priceRange
          ? {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: entityData.priceRange
              }
            }
          : undefined
      }
    case 'seoLocation':
      return {
        '@type': 'LocalBusiness',
        '@id': entityId,
        name: entityData.name,
        telephone: entityData.telephone,
        email: entityData.email,
        areaServed: entityData.areaServed?.map((area: string) => ({
          '@type': 'AdministrativeArea',
          name: area
        })),
        aggregateRating:
          entityData.reviews?.length > 0
            ? {
                '@type': 'AggregateRating',
                ratingValue: (
                  entityData.reviews.reduce(
                    (acc: number, r: any) => acc + r.reviewRating,
                    0
                  ) / entityData.reviews.length
                ).toFixed(1),
                reviewCount: entityData.reviews.length,
                bestRating: 5
              }
            : undefined,
        review: entityData.reviews?.map((r: any) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.author },
          datePublished: r.datePublished,
          reviewBody: r.reviewBody,
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.reviewRating,
            bestRating: 5
          }
        })),
        address: entityData.address
          ? {
              '@type': 'PostalAddress',
              ...entityData.address
            }
          : undefined,
        geo: entityData.geoCoordinates
          ? {
              '@type': 'GeoCoordinates',
              latitude: entityData.geoCoordinates.latitude,
              longitude: entityData.geoCoordinates.longitude
            }
          : undefined,
        openingHoursSpecification: entityData.officeHours?.map(
          (hours: any) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: hours.days,
            opens: hours.opens,
            closes: hours.closes
          })
        )
      }
    case 'seoFaq':
      return {
        '@type': 'Question',
        name: entityData.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entityData.answer
        }
      }
    case 'seoReview':
      return {
        '@type': 'Review',
        author: { '@type': 'Person', name: entityData.author },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: entityData.reviewRating,
          bestRating: 5
        },
        reviewBody: entityData.reviewBody,
        itemReviewed: entityData.itemReviewed
          ? { '@type': 'Thing', name: entityData.itemReviewed }
          : undefined,
        datePublished: entityData.datePublished
      }
    case 'seoEvent':
      return {
        '@type': 'Event',
        name: entityData.name,
        startDate: entityData.startDate,
        endDate: entityData.endDate,
        description: entityData.description,
        location: { '@type': 'Place', name: entityData.location },
        performer: { '@type': 'Organization', name: entityData.performer },
        image: entityData.image?.asset?.url
      }
    case 'seoProject':
      return {
        '@type': 'CreativeWork',
        name: entityData.name,
        description: entityData.description,
        genre: entityData.category,
        datePublished: entityData.completionDate,
        image: entityData.image?.asset?.url,
        url: entityData.url
      }
    case 'seoJob':
      return {
        '@type': 'JobPosting',
        title: entityData.title,
        description: entityData.description,
        employmentType: entityData.employmentType,
        baseSalary: entityData.salary,
        jobLocation: { '@type': 'Place', name: entityData.location },
        datePosted: entityData.datePosted,
        validThrough: entityData.validThrough
      }
    case 'seoProduct':
      return {
        '@type': 'Product',
        name: entityData.name,
        description: entityData.description,
        sku: entityData.sku,
        brand: { '@type': 'Brand', name: entityData.brand },
        offers: {
          '@type': 'Offer',
          price: entityData.price,
          priceCurrency: entityData.currency
        },
        image: entityData.image?.asset?.url
      }
    default:
      return null
  }
}

export function generateSchema(data: SEO, identity?: Identity): any {
  const graph: any[] = []
  const baseDomain = 'https://site-foundation.com'
  const primaryEntityId = `${baseDomain}${data.canonicalUrl || '/'}#webpage`

  // 1. Primary WebPage Entity
  const webpage: any = {
    '@type': data.schemaType || 'WebPage',
    '@id': primaryEntityId,
    name: data.metaTitle,
    description: data.metaDescription,
    url: `${baseDomain}${data.canonicalUrl || '/'}`,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${baseDomain}/#website` }
  }

  // 2. Add Identity (Organization/LocalBusiness) to the Graph
  if (identity) {
    const identityId = `${baseDomain}/#identity`
    const loc = identity.mainLocation
    const orgEntity: any = {
      '@type': 'LocalBusiness',
      '@id': identityId,
      name: identity.name,
      url: baseDomain,
      logo: identity.logo?.asset?.url,
      email: identity.email || loc?.email,
      telephone: loc?.telephone,
      address: loc?.address
        ? {
            '@type': 'PostalAddress',
            ...loc.address
          }
        : undefined,
      areaServed: loc?.areaServed?.map((area) => ({
        '@type': 'AdministrativeArea',
        name: area
      })),
      aggregateRating:
        (loc?.reviews?.length || 0) > 0
          ? {
              '@type': 'AggregateRating',
              ratingValue: (
                loc!.reviews!.reduce(
                  (acc: number, r: any) => acc + r.reviewRating,
                  0
                ) / loc!.reviews!.length
              ).toFixed(1),
              reviewCount: loc!.reviews!.length,
              bestRating: 5
            }
          : undefined,
      review: loc?.reviews?.map((r: any) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: r.author },
        datePublished: r.datePublished,
        reviewBody: r.reviewBody,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.reviewRating,
          bestRating: 5
        }
      })),
      sameAs: Object.values(identity.socials || {}).filter(Boolean)
    }

    // Link WebPage to the Identity
    webpage.publisher = { '@id': identityId }
    if (data.schemaType === 'AboutPage') {
      webpage.about = { '@id': identityId }
    }

    graph.push(orgEntity)
  }

  // 3. Process Custom Page Fields (FAQs, Instructions, etc.)
  if (data.schemaBreadcrumbs?.length) {
    webpage.breadcrumb = {
      '@type': 'BreadcrumbList',
      '@id': `${primaryEntityId}#breadcrumb`,
      itemListElement: data.schemaBreadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item ? `${baseDomain}${crumb.item}` : undefined
      }))
    }
  }

  if (data.faqItems?.length) {
    webpage.mainEntity = data.faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  }

  if (data.schemaType === 'Recipe' && data.recipeInstructions) {
    webpage.recipeIngredient = data.recipeIngredients
    webpage.recipeInstructions = data.recipeInstructions.map((step) => ({
      '@type': 'HowToStep',
      name: step.name,
      text: step.text
    }))
  }

  // 4. Process the referenced SEO Entities (The Graph Magic)
  if (data.pageEntities && data.pageEntities.length > 0) {
    data.pageEntities.forEach((entityRef) => {
      const generatedEntity = buildEntity(entityRef)
      if (generatedEntity) {
        graph.push(generatedEntity)

        // Robust linking: If page is "About" the entity (Person, Service, etc.)
        if (!webpage.about) webpage.about = []
        if (Array.isArray(webpage.about)) {
          webpage.about.push({ '@id': generatedEntity['@id'] })
        }
      }
    })
  }

  // Add webpage to graph at the end or wherever preferred
  graph.push(webpage)

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  }
}
