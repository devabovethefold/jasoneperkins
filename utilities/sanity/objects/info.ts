import { defineType, defineField } from 'sanity'
import { isUnique } from '../logic/isUnique'

export default defineType({
  name: 'info',
  title: 'Info',
  type: 'object',
  fieldsets: [
    {
      name: 'header',
      title: 'Header',
      options: {
        collapsible: true,
        collapsed: false
      }
    }
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The display title for this page.',
      fieldset: 'header',
      validation: (rule) => rule.required()
    }),
    defineField({
      name: 'subTitle',
      title: 'Subtitle',
      type: 'string',
      description:
        'Smaller subtitle that appears above or below the main title.',
      fieldset: 'header'
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The URL path for this page.',
      options: {
        source: (doc: any, options: any) => options.parent?.title,
        slugify: (title: string) =>
          title.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
        isUnique: isUnique
      }
    }),
    defineField({
      name: 'images',
      title: 'Main Image(s)',
      type: 'array',
      of: [{ type: 'customImage' }],
      options: {
        layout: 'grid'
      }
    }),
    defineField({
      name: 'author',
      title: 'Content Author',
      type: 'string',
      initialValue: 'Jason E. Perkins'
    }),
    defineField({
      name: 'publishedDate',
      title: 'Published Date',
      type: 'datetime',
      hidden: ({ document }) => document?._type === 'Newsletter',
      validation: (rule) => rule.required()
    }),
    defineField({
      name: 'updatedDate',
      title: 'Updated Date',
      type: 'datetime'
    })
  ],
  initialValue: () => ({
    publishedDate: new Date().toISOString()
  })
})
