import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoFaq',
  title: 'FAQ',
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
