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
  WebPage
} from 'schema-dts'
import type { SEO } from '../sanity/interfaces/seo'
import type { Identity } from '../sanity/interfaces/identity'

export function generateSchema(
  data: SEO,
  identity?: Identity
): WithContext<Thing> {
  const base = {
    '@context': 'https://schema.org',
    '@type': data.schemaType || 'WebPage',
    name: data.metaTitle,
    description: data.metaDescription,
    url: data.canonicalUrl
  }

  // Helper to optionally add shared fields
  const addShared = (obj: any) => {
    if (data.authorName)
      obj.author = { '@type': 'Person', name: data.authorName }
    if (data.datePublished) obj.datePublished = data.datePublished
    if (data.reviewRating) {
      obj.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: data.reviewRating,
        bestRating: 5
      }
    }
    return obj
  }

  const addBusiness = (obj: any) => {
    // Fallback to globally fetched Identity info if SEO object is missing fields
    if (data.email || identity?.email) obj.email = data.email || identity?.email
    if (data.telephone || identity?.phone)
      obj.telephone = data.telephone || identity?.phone

    if (data.address) {
      obj.address = {
        '@type': 'PostalAddress',
        streetAddress: data.address.streetAddress,
        addressLocality: data.address.addressLocality,
        addressRegion: data.address.addressRegion,
        postalCode: data.address.postalCode,
        addressCountry: data.address.addressCountry
      }
    } else if (identity?.address) {
      obj.address = identity.address
    }

    if (identity?.officeHours?.length) {
      obj.openingHoursSpecification = identity.officeHours.map((hours) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: hours.days,
        opens: hours.opens,
        closes: hours.closes
      }))
    }
    return obj
  }

  const addProductOffer = (obj: any) => {
    if (data.price || data.availability) {
      obj.offers = {
        '@type': 'Offer',
        price: data.price,
        priceCurrency: data.priceCurrency || 'USD',
        availability: data.availability
          ? `https://schema.org/${data.availability}`
          : undefined
      }
    }
    return obj
  }

  // Map to Specific Types
  switch (data.schemaType) {
    case 'LocalBusiness':
    case 'Organization':
    case 'Restaurant':
      return addBusiness({ ...base }) as WithContext<
        LocalBusiness | Organization
      >

    case 'Person':
      return addBusiness({
        ...base,
        jobTitle: data.jobTitle
      }) as WithContext<Person>

    case 'Article':
    case 'BlogPosting':
    case 'NewsArticle':
      return addShared({ ...base, headline: data.metaTitle }) as WithContext<
        Article | BlogPosting
      >

    case 'Product':
      return addShared(addProductOffer({ ...base })) as WithContext<Product>

    case 'FAQPage':
      return {
        ...base,
        mainEntity: data.faqItems?.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      } as WithContext<FAQPage>

    case 'QAPage':
      return {
        ...base,
        mainEntity: data.qaItems?.map((item) => ({
          '@type': 'Question',
          name: item.question,
          upvoteCount: item.upvoteCount,
          acceptedAnswer: item.acceptedAnswer
            ? {
                '@type': 'Answer',
                text: item.acceptedAnswer
              }
            : undefined
        }))
      } as WithContext<QAPage>

    case 'Recipe':
      return addShared({
        ...base,
        recipeIngredient: data.recipeIngredients,
        recipeInstructions: data.recipeInstructions?.map((step) => ({
          '@type': 'HowToStep',
          name: step.name,
          text: step.text
        }))
      }) as WithContext<Recipe>

    case 'HowTo':
      return {
        ...base,
        step: data.howToSteps?.map((step) => ({
          '@type': 'HowToStep',
          name: step.name,
          text: step.text
        }))
      } as WithContext<HowTo>

    case 'BreadcrumbList':
      return {
        ...base,
        itemListElement: data.schemaBreadcrumbs?.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.item
        }))
      } as WithContext<BreadcrumbList>

    case 'JobPosting':
      return {
        ...addShared(base),
        baseSalary: data.price
          ? {
              '@type': 'MonetaryAmount',
              currency: data.priceCurrency || 'USD',
              value: { '@type': 'QuantitativeValue', value: data.price }
            }
          : undefined,
        employmentType: data.employmentType,
        hiringOrganization: data.hiringOrganization
          ? {
              '@type': 'Organization',
              name: data.hiringOrganization
            }
          : undefined
      } as WithContext<JobPosting>

    case 'Event':
      return addBusiness(addProductOffer({ ...base })) as WithContext<Event>

    case 'SoftwareApplication':
      return addShared(
        addProductOffer({ ...base, operatingSystem: data.operatingSystem })
      ) as WithContext<SoftwareApplication>

    case 'Book':
      return addShared({ ...base, isbn: data.isbn }) as WithContext<Book>

    case 'VideoObject':
    case 'PodcastEpisode':
    case 'MusicRecording':
      return addShared({
        ...base,
        duration: data.duration,
        contentUrl: data.contentUrl
      }) as WithContext<VideoObject | PodcastEpisode | MusicRecording>

    case 'ItemList':
    case 'Carousel':
      return {
        ...base,
        itemListElement: data.itemListElements?.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: item.url,
          name: item.name
        }))
      } as WithContext<ItemList>

    case 'ClaimReview':
      return addShared({
        ...base,
        claimReviewed: data.claimReviewed
      }) as WithContext<ClaimReview>

    case 'Speakable':
      return {
        ...base,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: data.speakableSelectors
        }
      } as WithContext<WebPage>

    default:
      // Fallback for WebPage, AboutPage, ContactPage, etc.
      return base as WithContext<Thing>
  }
}
