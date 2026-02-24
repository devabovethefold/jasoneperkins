import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'qaItem',
  title: 'Q&A Item',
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
