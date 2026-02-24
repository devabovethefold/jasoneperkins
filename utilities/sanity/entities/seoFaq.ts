import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoFaq',
  title: 'SEO Entity: FAQ',
  type: 'document',
  icon: () => '❓',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    })
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'answer'
    }
  }
})
