import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoService',
  title: 'SEO Entity: Service or Product',
  type: 'document',
  icon: () => '💼',
  fields: [
    defineField({
      name: 'name',
      title: 'Service/Product Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A brief description of this service.'
    }),
    defineField({
      name: 'priceRange',
      title: 'Price Range (Optional)',
      type: 'string',
      description: 'e.g., $$$, or $100-$500'
    }),
    defineField({
      name: 'image',
      title: 'Representative Image',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'serviceType',
      title: 'Service Category',
      type: 'string',
      description:
        'The machine-readable category (e.g., WebDesign, MarketingService).'
    }),
    defineField({
      name: 'areaServed',
      title: 'Service Area(s)',
      type: 'array',
      of: [{ type: 'string' }],
      description:
        'Cities, states, or regions where this specific service is provided.'
    }),
    defineField({
      name: 'aggregateRating',
      title: 'Aggregate Rating (Manual Override)',
      type: 'seoAggregateRating',
      description:
        'Optional: Manually enter ratings if no individual reviews are listed below.'
    }),
    defineField({
      name: 'reviews',
      title: 'Service Reviews',
      type: 'array',
      of: [{ type: 'review' }],
      description: 'Individual reviews for this specific service.'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'priceRange',
      media: 'image'
    }
  }
})
