import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoReview',
  title: 'SEO Entity: Standalone Review',
  type: 'document',
  icon: () => '⭐',
  fields: [
    defineField({
      name: 'author',
      title: 'Reviewer Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'reviewRating',
      title: 'Rating (1-5)',
      type: 'number',
      validation: (Rule) => Rule.min(1).max(5).required()
    }),
    defineField({
      name: 'reviewBody',
      title: 'Review Content',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'itemReviewed',
      title: 'Item Reviewed',
      type: 'string',
      description: 'e.g., Name of the company, service, or product.'
    }),
    defineField({
      name: 'datePublished',
      title: 'Date Published',
      type: 'date',
      initialValue: () => new Date().toISOString().split('T')[0]
    })
  ],
  preview: {
    select: {
      title: 'author',
      subtitle: 'reviewRating',
      item: 'itemReviewed'
    },
    prepare({ title, subtitle, item }) {
      return {
        title: `${title} - ${subtitle} ⭐`,
        subtitle: `Review of: ${item || 'N/A'}`
      }
    }
  }
})
