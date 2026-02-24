import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'socials',
  title: 'Socials',
  type: 'object',
  fields: [
    defineField({
      name: 'bluesky',
      type: 'url',
      title: 'BlueSky'
    }),
    defineField({
      name: 'facebook',
      type: 'url',
      title: 'Facebook'
    }),
    defineField({
      name: 'github',
      type: 'url',
      title: 'GitHub'
    }),
    defineField({
      name: 'googleMaps',
      type: 'url',
      title: 'Google Business Profile (Maps URL)'
    }),
    defineField({
      name: 'instagram',
      type: 'url',
      title: 'Instagram'
    }),
    defineField({
      name: 'linkedin',
      type: 'url',
      title: 'LinkedIn'
    }),
    defineField({
      name: 'pinterest',
      type: 'url',
      title: 'Pinterest'
    }),
    defineField({
      name: 'threads',
      type: 'url',
      title: 'Threads'
    }),
    defineField({
      name: 'tiktok',
      type: 'url',
      title: 'TikTok'
    }),
    defineField({
      name: 'twitter',
      type: 'url',
      title: 'Twitter / X'
    }),
    defineField({
      name: 'youtube',
      type: 'url',
      title: 'YouTube'
    })
  ]
})
