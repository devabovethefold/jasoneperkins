import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'address',
  title: 'Address',
  type: 'object',
  fields: [
    defineField({
      name: 'streetAddress',
      type: 'string',
      title: 'Street Address'
    }),
    defineField({ name: 'addressLocality', type: 'string', title: 'City' }),
    defineField({
      name: 'addressRegion',
      type: 'string',
      title: 'State / Region'
    }),
    defineField({
      name: 'postalCode',
      type: 'string',
      title: 'Postal Code'
    }),
    defineField({
      name: 'addressCountry',
      type: 'string',
      title: 'Country (e.g., US)'
    })
  ]
})
