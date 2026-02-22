import { defineType, defineField, type Rule } from 'sanity'

export default defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    { name: 'info', title: 'Page Info', default: true },
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO' }
  ],
  fields: [
    defineField({
      name: 'info',
      title: 'Page Information',
      type: 'info',
      group: 'info'
    }),
    defineField({
      name: 'content',
      title: 'Content Sections',
      type: 'array',
      of: [{ type: 'section' }],
      group: 'content'
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo'
    })
  ],
  preview: {
    select: {
      title: 'info.title',
      slug: 'info.slug.current',
      images: 'images'
    },
    prepare(selection) {
      const { title, slug, images } = selection
      return {
        title: title || 'Untitled Page',
        subtitle: slug ? `/${slug}` : 'No slug',
        media: images?.[0] || '📄'
      }
    }
  }
})
