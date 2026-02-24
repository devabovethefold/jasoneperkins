import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoProject',
  title: 'SEO Entity: Project / Work',
  type: 'document',
  icon: () => '🎨',
  fields: [
    defineField({
      name: 'name',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string'
    }),
    defineField({
      name: 'category',
      title: 'Project Category',
      type: 'string',
      description: 'e.g., Web Development, Graphic Design'
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
      type: 'text',
      rows: 4
    }),
    defineField({
      name: 'completionDate',
      title: 'Completion Date',
      type: 'date'
    }),
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'url',
      title: 'Project URL',
      type: 'url'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'client',
      media: 'image'
    }
  }
})
