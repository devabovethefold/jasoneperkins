import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'listItem',
  title: 'List Item',
  type: 'object',
  fields: [
    defineField({ name: 'name', title: 'Item Name', type: 'string' }),
    defineField({ name: 'url', title: 'Item URL', type: 'url' })
  ]
})
