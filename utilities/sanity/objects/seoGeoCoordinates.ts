import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoGeoCoordinates',
  title: 'Geo Coordinates',
  type: 'object',
  fields: [
    defineField({ name: 'latitude', type: 'number', title: 'Latitude' }),
    defineField({ name: 'longitude', type: 'number', title: 'Longitude' })
  ]
})
