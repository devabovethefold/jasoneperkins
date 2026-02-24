import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoLocation',
  title: 'SEO Entity: Physical Location',
  type: 'document',
  icon: () => '📍',
  fields: [
    defineField({
      name: 'name',
      title: 'Location Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'e.g., Main Office, Downtown Branch'
    }),
    defineField({
      name: 'telephone',
      title: 'Local Telephone',
      type: 'string'
    }),
    defineField({
      name: 'email',
      title: 'Local Email',
      type: 'string',
      validation: (Rule) => Rule.email()
    }),
    defineField({
      name: 'address',
      title: 'Physical Address',
      type: 'address',
      description: 'Uses the existing address object schema.'
    }),
    defineField({
      name: 'geoCoordinates',
      title: 'Map Coordinates',
      type: 'seoGeoCoordinates'
    }),
    defineField({
      name: 'officeHours',
      title: 'Local Office Hours',
      type: 'array',
      of: [{ type: 'hours' }],
      description: 'Uses the existing hours object schema.'
    }),
    defineField({
      name: 'areaServed',
      title: 'Service Radius / Areas',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g., "30 mile radius", or "Cuyahoga County".'
    }),
    defineField({
      name: 'reviews',
      title: 'Location Reviews',
      type: 'array',
      of: [{ type: 'review' }],
      description: 'Individual reviews for this specific local office.'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'address.addressLocality'
    }
  }
})
