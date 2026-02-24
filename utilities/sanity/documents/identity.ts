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
      name: 'mainLocation',
      title: 'Primary / Main Location',
      type: 'reference',
      to: [{ type: 'seoLocation' }],
      group: 'contact',
      description: 'The headquarters or primary physical office.'
    }),
    defineField({
      name: 'otherLocations',
      title: 'Other Locations / Branches',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'seoLocation' }] }],
      group: 'contact',
      description: 'Secondary physical locations or service branches.'
    }),
    defineField({
      name: 'email',
      title: 'Organization-wide Email',
      type: 'string',
      group: 'contact',
      description: 'General inquiry email if different from location emails.',
      validation: (Rule) => Rule.email()
    }),
    defineField({
      name: 'socials',
      title: 'Socials',
      type: 'socials',
      group: 'socials'
    })
  ]
})
