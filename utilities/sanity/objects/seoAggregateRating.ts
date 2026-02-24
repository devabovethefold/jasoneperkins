import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'seoAggregateRating',
  title: 'Aggregate Rating',
  type: 'object',
  fields: [
    defineField({
      name: 'ratingValue',
      title: 'Rating Value (e.g., 4.8)',
      type: 'number'
    }),
    defineField({
      name: 'reviewCount',
      title: 'Review Count (e.g., 150)',
      type: 'number'
    })
  ]
})
