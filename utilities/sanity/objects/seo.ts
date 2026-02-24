import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'seo',
  title: 'SEO & Structured Data',
  type: 'object',
  groups: [
    { name: 'meta', title: 'Meta Tags', default: true },
    { name: 'schema', title: 'Schema (JSON-LD)' },
    { name: 'advanced', title: 'Advanced & Robots' },
    { name: 'analysis', title: 'Keywords' }
  ],
  fieldsets: [
    {
      name: 'schemaShared',
      title: 'Shared Schema Attributes',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'schemaBusiness',
      title: 'Business, Person & Location Info',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'schemaProduct',
      title: 'Product & Offer Info',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'schemaMedia',
      title: 'Media & Creative Work Info',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'schemaLists',
      title: 'Structured Lists & Arrays',
      options: { collapsible: true, collapsed: true }
    }
  ],
  fields: [
    // ==========================================
    // META TAGS
    // ==========================================
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      group: 'meta',
      validation: (Rule) =>
        Rule.max(60).warning('Longer titles may be truncated.')
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      group: 'meta',
      validation: (Rule) =>
        Rule.max(160).warning('Longer descriptions may be truncated.')
    }),
    defineField({
      name: 'breadcrumbsTitle',
      title: 'Breadcrumbs Title',
      type: 'string',
      group: 'meta',
      description:
        'Short title for breadcrumbs (defaults to Meta Title if empty).'
    }),

    // ==========================================
    // ADVANCED & ROBOTS
    // ==========================================
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'advanced'
    }),
    defineField({
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      initialValue: false,
      group: 'advanced'
    }),
    defineField({
      name: 'noFollow',
      title: 'No Follow',
      type: 'boolean',
      initialValue: false,
      group: 'advanced'
    }),

    // ==========================================
    // SCHEMA TYPE SELECTOR
    // ==========================================
    defineField({
      name: 'schemaType',
      title: 'Primary Schema Type',
      type: 'string',
      group: 'schema',
      initialValue: 'WebPage',
      description:
        'Select the primary structured data type for this page (includes Rank Math Free & PRO types).',
      options: {
        list: [
          { title: 'About and Mentions', value: 'AboutPage' },
          { title: 'Article', value: 'Article' },
          { title: 'Blog Post', value: 'BlogPosting' },
          { title: 'Book', value: 'Book' },
          { title: 'Breadcrumb List', value: 'BreadcrumbList' },
          { title: 'Carousel', value: 'Carousel' },
          { title: 'Claim Review (Fact Check)', value: 'ClaimReview' },
          { title: 'Collection Page', value: 'CollectionPage' },
          { title: 'Course', value: 'Course' },
          { title: 'Dataset', value: 'Dataset' },
          { title: 'Event', value: 'Event' },
          { title: 'FAQ Page', value: 'FAQPage' },
          { title: 'HowTo', value: 'HowTo' },
          { title: 'Item List', value: 'ItemList' },
          { title: 'Job Posting', value: 'JobPosting' },
          { title: 'Local SEO / Business', value: 'LocalBusiness' },
          { title: 'Movie', value: 'Movie' },
          { title: 'Music', value: 'MusicRecording' },
          { title: 'News Article', value: 'NewsArticle' },
          { title: 'Organization', value: 'Organization' },
          { title: 'Person', value: 'Person' },
          { title: 'Podcast Episode', value: 'PodcastEpisode' },
          { title: 'Product', value: 'Product' },
          { title: 'Profile Page', value: 'ProfilePage' },
          { title: 'Q&A Page', value: 'QAPage' },
          { title: 'Recipe', value: 'Recipe' },
          { title: 'Restaurant', value: 'Restaurant' },
          { title: 'Service', value: 'Service' },
          { title: 'Site Navigation Element', value: 'SiteNavigationElement' },
          { title: 'Software Application', value: 'SoftwareApplication' },
          { title: 'Speakable', value: 'Speakable' },
          { title: 'Video', value: 'VideoObject' },
          { title: 'Web Page', value: 'WebPage' }
        ]
      }
    }),

    // ==========================================
    // SHARED ATTRIBUTES (Dates, Authors, Review Ratings)
    // ==========================================
    defineField({
      name: 'authorName',
      title: 'Author / Creator Name',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaShared',
      hidden: ({ parent }) =>
        ![
          'Article',
          'BlogPosting',
          'NewsArticle',
          'Book',
          'ClaimReview',
          'Recipe',
          'PodcastEpisode',
          'Course',
          'Dataset'
        ].includes(parent?.schemaType)
    }),
    defineField({
      name: 'datePublished',
      title: 'Date Published',
      type: 'datetime',
      group: 'schema',
      fieldset: 'schemaShared',
      hidden: ({ parent }) =>
        ![
          'Article',
          'BlogPosting',
          'NewsArticle',
          'VideoObject',
          'ClaimReview',
          'JobPosting',
          'Dataset'
        ].includes(parent?.schemaType)
    }),
    defineField({
      name: 'reviewRating',
      title: 'Review Rating (Out of 5)',
      type: 'number',
      group: 'schema',
      fieldset: 'schemaShared',
      description:
        'Used for Products, Books, Recipes, Movies, Software, or Fact Checks.',
      validation: (Rule) => Rule.min(1).max(5),
      hidden: ({ parent }) =>
        ![
          'Product',
          'Book',
          'Course',
          'Movie',
          'Recipe',
          'SoftwareApplication',
          'Organization',
          'Restaurant',
          'LocalBusiness',
          'ClaimReview'
        ].includes(parent?.schemaType)
    }),

    // ==========================================
    // BUSINESS, PERSON & LOCATION
    // ==========================================
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaBusiness',
      hidden: ({ parent }) =>
        !['Organization', 'LocalBusiness', 'Person', 'Restaurant'].includes(
          parent?.schemaType
        )
    }),
    defineField({
      name: 'telephone',
      title: 'Telephone',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaBusiness',
      hidden: ({ parent }) =>
        !['Organization', 'LocalBusiness', 'Person', 'Restaurant'].includes(
          parent?.schemaType
        )
    }),
    defineField({
      name: 'jobTitle',
      title: 'Job Title',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaBusiness',
      hidden: ({ parent }) => parent?.schemaType !== 'Person'
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'object',
      group: 'schema',
      fieldset: 'schemaBusiness',
      hidden: ({ parent }) =>
        ![
          'Organization',
          'LocalBusiness',
          'Person',
          'Restaurant',
          'Event',
          'JobPosting'
        ].includes(parent?.schemaType),
      fields: [
        defineField({
          name: 'streetAddress',
          type: 'string',
          title: 'Street Address'
        }),
        defineField({ name: 'addressLocality', type: 'string', title: 'City' }),
        defineField({
          name: 'addressRegion',
          type: 'string',
          title: 'State / Region'
        }),
        defineField({
          name: 'postalCode',
          type: 'string',
          title: 'Postal Code'
        }),
        defineField({
          name: 'addressCountry',
          type: 'string',
          title: 'Country (e.g., US)'
        })
      ]
    }),

    // ==========================================
    // PRODUCT, JOB & OFFER INFO
    // ==========================================
    defineField({
      name: 'price',
      title: 'Price / Base Salary',
      type: 'number',
      group: 'schema',
      fieldset: 'schemaProduct',
      hidden: ({ parent }) =>
        ![
          'Product',
          'Course',
          'SoftwareApplication',
          'Event',
          'JobPosting'
        ].includes(parent?.schemaType)
    }),
    defineField({
      name: 'priceCurrency',
      title: 'Currency (e.g., USD)',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaProduct',
      hidden: ({ parent }) =>
        ![
          'Product',
          'Course',
          'SoftwareApplication',
          'Event',
          'JobPosting'
        ].includes(parent?.schemaType)
    }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaProduct',
      hidden: ({ parent }) =>
        !['Product', 'Event'].includes(parent?.schemaType),
      options: {
        list: ['InStock', 'OutOfStock', 'PreOrder']
      }
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaProduct',
      hidden: ({ parent }) => parent?.schemaType !== 'JobPosting',
      options: {
        list: ['FULL_TIME', 'PART_TIME', 'CONTRACTOR', 'TEMPORARY', 'INTERN']
      }
    }),
    defineField({
      name: 'hiringOrganization',
      title: 'Hiring Organization',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaProduct',
      hidden: ({ parent }) => parent?.schemaType !== 'JobPosting'
    }),

    // ==========================================
    // MEDIA & CREATIVE WORKS (Books, Apps, Video, Recipes)
    // ==========================================
    defineField({
      name: 'isbn',
      title: 'ISBN',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaMedia',
      hidden: ({ parent }) => parent?.schemaType !== 'Book'
    }),
    defineField({
      name: 'operatingSystem',
      title: 'Operating System',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaMedia',
      hidden: ({ parent }) => parent?.schemaType !== 'SoftwareApplication'
    }),
    defineField({
      name: 'duration',
      title: 'Duration (ISO 8601 Format, e.g., PT1H30M)',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaMedia',
      hidden: ({ parent }) =>
        !['VideoObject', 'PodcastEpisode', 'Movie', 'Recipe', 'HowTo'].includes(
          parent?.schemaType
        )
    }),
    defineField({
      name: 'contentUrl',
      title: 'Media / Content URL',
      type: 'url',
      group: 'schema',
      fieldset: 'schemaMedia',
      hidden: ({ parent }) =>
        !['VideoObject', 'PodcastEpisode', 'MusicRecording'].includes(
          parent?.schemaType
        )
    }),
    defineField({
      name: 'claimReviewed',
      title: 'Claim Reviewed (Fact Check)',
      type: 'string',
      group: 'schema',
      fieldset: 'schemaMedia',
      hidden: ({ parent }) => parent?.schemaType !== 'ClaimReview'
    }),

    // ==========================================
    // STRUCTURED LISTS & ARRAYS
    // ==========================================

    // Breadcrumb List
    defineField({
      name: 'schemaBreadcrumbs',
      title: 'Schema Breadcrumb Items',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'BreadcrumbList',
      of: [
        defineField({
          name: 'breadcrumbItem',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Link Text', type: 'string' }),
            defineField({ name: 'item', title: 'URL', type: 'url' })
          ]
        })
      ]
    }),

    // FAQ Page
    defineField({
      name: 'faqItems',
      title: 'FAQ Items',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'FAQPage',
      of: [
        defineField({
          name: 'faqItem',
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string'
            }),
            defineField({ name: 'answer', title: 'Answer', type: 'text' })
          ]
        })
      ]
    }),

    // Q&A Page
    defineField({
      name: 'qaItems',
      title: 'Q&A Items',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'QAPage',
      of: [
        defineField({
          name: 'qaItem',
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string'
            }),
            defineField({
              name: 'upvoteCount',
              title: 'Upvotes',
              type: 'number'
            }),
            defineField({
              name: 'acceptedAnswer',
              title: 'Accepted Answer',
              type: 'text'
            })
          ]
        })
      ]
    }),

    // Recipe
    defineField({
      name: 'recipeIngredients',
      title: 'Recipe Ingredients',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'Recipe',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'recipeInstructions',
      title: 'Recipe Instructions',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'Recipe',
      of: [
        defineField({
          name: 'step',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Step Title', type: 'string' }),
            defineField({
              name: 'text',
              title: 'Step Description',
              type: 'text'
            })
          ]
        })
      ]
    }),

    // HowTo Steps
    defineField({
      name: 'howToSteps',
      title: 'How-To Steps',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) => parent?.schemaType !== 'HowTo',
      of: [
        defineField({
          name: 'step',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Step Title', type: 'string' }),
            defineField({
              name: 'text',
              title: 'Step Instructions',
              type: 'text'
            })
          ]
        })
      ]
    }),

    // Speakable (Rank Math PRO Feature)
    defineField({
      name: 'speakableSelectors',
      title: 'Speakable CSS Selectors',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      description:
        'CSS selectors for content that is appropriate for text-to-speech playback (e.g., ".headline", ".summary").',
      hidden: ({ parent }) => parent?.schemaType !== 'Speakable',
      of: [{ type: 'string' }]
    }),

    // Item List / Carousel
    defineField({
      name: 'itemListElements',
      title: 'Item List / Carousel Elements',
      type: 'array',
      group: 'schema',
      fieldset: 'schemaLists',
      hidden: ({ parent }) =>
        !['ItemList', 'Carousel'].includes(parent?.schemaType),
      of: [
        defineField({
          name: 'listItem',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Item Name', type: 'string' }),
            defineField({ name: 'url', title: 'Item URL', type: 'url' })
          ]
        })
      ]
    })
  ]
})
