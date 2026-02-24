import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'breadcrumbItem',
  title: 'Breadcrumb Item',
  type: 'object',
  fields: [
    defineField({ name: 'name', title: 'Link Text', type: 'string' }),
    defineField({ name: 'item', title: 'URL', type: 'url' })
  ]
})
