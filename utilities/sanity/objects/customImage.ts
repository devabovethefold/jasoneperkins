import { defineType, defineField, type Rule } from 'sanity'

export default defineType({
  name: 'customImage',
  title: 'Custom Image',
  type: 'image',
  fields: [
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      description:
        'Optional: Describe the image for accessibility. Leave blank for decorative images.'
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Optional: Add a caption to the image.'
    }),
    defineField({
      name: 'cdnUrl',
      title: 'CDN URL',
      type: 'url',
      description: 'Optional: Automatically generated CDN URL for the image.'
    })
  ]
})
