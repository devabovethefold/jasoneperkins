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
        "reviews": *[_type == "review" && references(^._id)] {
          author,
          datePublished,
          reviewRating,
          reviewBody,
          authorImage { asset { url } }
        }
      }
      ... on SeoLocation {
        _type
        name
        telephone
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
        "reviews": *[_type == "review" && references(^._id)] {
          author,
          datePublished,
          reviewRating,
          reviewBody,
          authorImage { asset { url } }
        }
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
