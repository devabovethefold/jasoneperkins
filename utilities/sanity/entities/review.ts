import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'review',
  title: 'Business Review / Testimonial',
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
      name: 'datePublished',
      title: 'Date Published',
      type: 'date',
      initialValue: () => new Date().toISOString().split('T')[0]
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
      type: 'reference',
      to: [{ type: 'seoService' }, { type: 'seoLocation' }],
      description: 'Link this review to a specific service or location.'
    }),
    defineField({
      name: 'authorImage',
      title: 'Author Image (Optional)',
      type: 'image',
      options: { hotspot: true }
    })
  ],
  preview: {
    select: {
      title: 'author',
      subtitle: 'reviewRating',
      media: 'authorImage'
    },
    prepare({ title, subtitle, media }) {
      return {
        title: `${title} - ${subtitle} ⭐`,
        media
      }
    }
  }
})
