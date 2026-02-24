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

    email
    telephone
    jobTitle

    address {
      streetAddress
      addressLocality
      addressRegion
      postalCode
      addressCountry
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
