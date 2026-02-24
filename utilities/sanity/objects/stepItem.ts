import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'stepItem',
  title: 'Step Item',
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
