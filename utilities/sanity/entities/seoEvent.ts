import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoEvent',
  title: 'SEO Entity: Event',
  type: 'document',
  icon: () => '📅',
  fields: [
    defineField({
      name: 'name',
      title: 'Event Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date & Time',
      type: 'datetime',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'endDate',
      title: 'End Date & Time',
      type: 'datetime'
    }),
    defineField({
      name: 'description',
      title: 'Event Description',
      type: 'text',
      rows: 4
    }),
    defineField({
      name: 'location',
      title: 'Event Location',
      type: 'string',
      description: 'Physical address or virtual URL.'
    }),
    defineField({
      name: 'performer',
      title: 'Performer / Speaker',
      type: 'string'
    }),
    defineField({
      name: 'image',
      title: 'Event Image',
      type: 'image',
      options: { hotspot: true }
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'startDate',
      media: 'image'
    }
  }
})
