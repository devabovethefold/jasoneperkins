import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'socials',
  title: 'Socials',
  type: 'object',
  fields: [
    (defineField({
      name: 'facebook',
      type: 'url',
      title: 'Facebook',
      group: 'socials'
    }),
    defineField({
      name: 'instagram',
      type: 'url',
      title: 'Instagram'
    }),
    defineField({
      name: 'twitter',
      type: 'url',
      title: 'Twitter'
    }),
    defineField({
      name: 'linkedin',
      type: 'url',
      title: 'LinkedIn'
    }),
    defineField({
      name: 'youtube',
      type: 'url',
      title: 'YouTube'
    }),
    defineField({
      name: 'tiktok',
      type: 'url',
      title: 'TikTok'
    }),
    defineField({
      name: 'pinterest',
      type: 'url',
      title: 'Pinterest'
    }))
  ]
})
