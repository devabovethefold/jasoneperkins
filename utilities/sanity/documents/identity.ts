import { defineType, defineField, type Rule } from 'sanity'

export default defineType({
  name: 'Identity',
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
      name: 'logo',
      title: 'Organization Logo',
      type: 'CustomImage',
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
      of: [
        defineField({
          name: 'hoursPattern',
          type: 'object',
          fields: [
            defineField({
              name: 'days',
              title: 'Days of the Week',
              type: 'array',
              of: [{ type: 'string' }],
              options: {
                list: [
                  { title: 'Monday', value: 'Monday' },
                  { title: 'Tuesday', value: 'Tuesday' },
                  { title: 'Wednesday', value: 'Wednesday' },
                  { title: 'Thursday', value: 'Thursday' },
                  { title: 'Friday', value: 'Friday' },
                  { title: 'Saturday', value: 'Saturday' },
                  { title: 'Sunday', value: 'Sunday' }
                ]
              },
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: 'opens',
              title: 'Opening Time',
              type: 'string',
              description: 'Format: HH:MM (e.g. 08:00)',
              validation: (Rule) =>
                Rule.required().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
                  name: 'HH:MM Format'
                })
            }),
            defineField({
              name: 'closes',
              title: 'Closing Time',
              type: 'string',
              description: 'Format: HH:MM (e.g. 17:30)',
              validation: (Rule) =>
                Rule.required().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
                  name: 'HH:MM Format'
                })
            })
          ],
          preview: {
            select: {
              days: 'days',
              opens: 'opens',
              closes: 'closes'
            },
            prepare(selection) {
              const { days, opens, closes } = selection
              return {
                title: `${days?.join(', ') || 'Select days'}`,
                subtitle: `${opens || '??'} to ${closes || '??'}`
              }
            }
          }
        })
      ]
    }),
    defineField({
      name: 'socials',
      title: 'Socials',
      type: 'socials',
      group: 'socials'
    })
  ]
})
