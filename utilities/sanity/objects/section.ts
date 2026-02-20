import { defineType, defineField, type Rule } from 'sanity'

export default defineType({
  name: 'section',
  title: 'Section',
  type: 'object',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'advanced', title: 'Advanced' }
  ],
  fieldsets: [{ name: 'heading', title: 'Heading' }],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      fieldset: 'heading'
    }),
    defineField({
      name: 'subTitle',
      title: 'Subtitle',
      type: 'string',
      fieldset: 'heading'
    }),
    defineField({
      name: 'body',
      title: 'Body Text',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'images',
      title: 'Image(s)',
      type: 'array',
      of: [{ type: 'customImage' }],
      options: {
        layout: 'grid'
      }
    }),
    defineField({
      name: 'role',
      title: 'Marketing Role',
      type: 'string',
      options: {
        list: [
          { title: 'About Us', value: 'About Us' },
          { title: 'Benefits', value: 'Benefits' },
          { title: 'CTA', value: 'CTA' },
          { title: 'Differences', value: 'Differences' },
          { title: 'FAQs', value: 'FAQs' },
          { title: 'Features', value: 'Features' },
          { title: 'Process', value: 'Process' },
          { title: 'Social Proof', value: 'Social Proof' },
          { title: 'Solutions', value: 'Solutions' },
          { title: 'Struggles', value: 'Struggles' }
        ]
      }
    })
  ],
  preview: {
    select: {
      title: 'title',
      role: 'role',
      images: 'images'
    },
    prepare(selection) {
      const { title, role, images } = selection
      return {
        title: title || 'Untitled section',
        subtitle: role || 'No marketing role',
        media: images?.[0] || '📄'
      }
    }
  }
})
