export const seoFragment = `
  fragment SeoFields on Seo {
    _type
    metaTitle
    metaDescription
    breadcrumbsTitle
    canonicalUrl
    noIndex
    noFollow
    schemaType

    authorName
    datePublished
    reviewRating

    pageEntities {
      ... on SeoPerson {
        _type
        name
        jobTitle
        description
        image {
          asset {
            url
          }
        }
        sameAs
        knowsAbout
        worksFor
        awards
      }
      ... on SeoService {
        _type
        name
        description
        priceRange
        image {
          asset {
            url
          }
        }
        serviceType
        areaServed
        aggregateRating {
          ratingValue
          reviewCount
        }
        reviews {
          author
          datePublished
          reviewRating
          reviewBody
          authorImage { asset { url } }
        }
      }
      ... on SeoLocation {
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
      ... on SeoFaq {
        _type
        question
        answer
      }
      ... on SeoReview {
        _type
        author
        reviewRating
        reviewBody
        itemReviewed
        datePublished
      }
      ... on SeoEvent {
        _type
        name
        startDate
        endDate
        description
        location
        performer
        image { asset { url } }
      }
      ... on SeoProject {
        _type
        name
        client
        category
        description
        completionDate
        image { asset { url } }
        url
      }
      ... on SeoJob {
        _type
        title
        description
        employmentType
        salary
        location
        datePosted
        validThrough
      }
      ... on SeoProduct {
        _type
        name
        description
        sku
        brand
        price
        currency
        image { asset { url } }
      }
    }

    price
    priceCurrency
    availability
    employmentType
    hiringOrganization

    isbn
    operatingSystem
    duration
    contentUrl
    claimReviewed

    schemaBreadcrumbs {
      name
      item
    }
    faqItems {
      question
      answer
    }
    qaItems {
      question
      upvoteCount
      acceptedAnswer
    }
    recipeIngredients
    recipeInstructions {
      name
      text
    }
    howToSteps {
      name
      text
    }
    speakableSelectors
    itemListElements {
      name
      url
    }
  }
`
