import { defineType, defineField, type Rule } from 'sanity'

export default defineType({
  name: 'identity',
  title: 'Identity / Contact Info',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Business Details', default: true },
    { name: 'contact', title: 'Contact Details' },
    { name: 'socials', title: 'Socials Media Links' }
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Organization Name',
      type: 'string',
      group: 'identity',
      initialValue: 'Early Childhood Learning Center'
    }),
    defineField({
      name: 'shortName',
      title: 'Short Name (PWA / Mobile App Title)',
      description:
        'Used when users save your site to their phone home screen. Keep under 12 characters.',
      type: 'string',
      group: 'identity',
      validation: (Rule) =>
        Rule.max(12).warning(
          'Short names longer than 12 characters may be truncated on iOS.'
        )
    }),
    defineField({
      name: 'logo',
      title: 'Organization Logo',
      type: 'customImage',
      group: 'identity'
    }),
    defineField({
      name: 'email',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
      validation: (Rule) => Rule.email()
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
      validation: (Rule) =>
        Rule.regex(/^[0-9+\-\s()]+$/, {
          name: 'phone number'
        }).warning('Use only digits, spaces, +, -, and parentheses')
    }),
    defineField({
      name: 'address',
      title: 'Physical Address',
      type: 'text',
      rows: 3,
      group: 'contact'
    }),
    defineField({
      name: 'officeHours',
      title: 'Office Hours',
      type: 'array',
      group: 'contact',
      description:
        'Granular business hours for Schema.org LocalBusiness indexing.',
      of: [{ type: 'hours' }]
    }),
    defineField({
      name: 'socials',
      title: 'Socials',
      type: 'socials',
      group: 'socials'
    }),
    defineField({
      name: 'areaServed',
      title: 'Primary Service Area',
      type: 'array',
      group: 'identity',
      of: [{ type: 'string' }],
      description:
        'The main region(s) this business serves (e.g., "Northwest Arkansas").'
    }),
    defineField({
      name: 'priceRange',
      title: 'Business Price Range',
      type: 'string',
      group: 'identity',
      description: 'e.g., $$, or "Budget-friendly".'
    }),
    defineField({
      name: 'reviews',
      title: 'Business Reviews',
      type: 'array',
      group: 'identity',
      of: [{ type: 'review' }],
      description: 'Testimonials for the global business entity.'
    })
  ]
})
