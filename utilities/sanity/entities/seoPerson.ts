import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoPerson',
  title: 'SEO Entity: Person',
  type: 'document',
  icon: () => '👤',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'jobTitle',
      title: 'Job Title',
      type: 'string',
      description: 'Optional: e.g., CEO, Founder, Lead Developer'
    }),
    defineField({
      name: 'description',
      title: 'Short Bio',
      type: 'text',
      rows: 3,
      description: 'A brief description of this person for search engines.'
    }),
    defineField({
      name: 'image',
      title: 'Profile Picture / Headshot',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'sameAs',
      title: 'Social Media / Reference Links',
      type: 'array',
      of: [{ type: 'url' }],
      description:
        'Links to LinkedIn, Twitter, Wikipedia, or an official author page to verify this person.'
    }),
    defineField({
      name: 'knowsAbout',
      title: 'Expertise / Topics',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Topics or keywords this person is a recognized expert in.'
    }),
    defineField({
      name: 'worksFor',
      title: 'Professional Affiliation',
      type: 'string',
      description: 'e.g., Perkins Creative, Google, etc.',
      initialValue: 'Site Administrator'
    }),
    defineField({
      name: 'awards',
      title: 'Awards & Recognitions',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List any professional awards, certifications, or honors.'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'jobTitle',
      media: 'image'
    }
  }
})
