import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoJob',
  title: 'SEO Entity: Job Posting',
  type: 'document',
  icon: () => '📢',
  fields: [
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Job Description',
      type: 'text',
      rows: 6,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          'FULL_TIME',
          'PART_TIME',
          'CONTRACTOR',
          'TEMPORARY',
          'INTERN',
          'VOLUNTEER',
          'PER_DIEM',
          'OTHER'
        ]
      },
      initialValue: 'FULL_TIME'
    }),
    defineField({
      name: 'salary',
      title: 'Salary / Compensation',
      type: 'string',
      description: 'e.g., $50,000 - $70,000 per year'
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g., Remote, or New York, NY'
    }),
    defineField({
      name: 'datePosted',
      title: 'Date Posted',
      type: 'date',
      initialValue: () => new Date().toISOString().split('T')[0]
    }),
    defineField({
      name: 'validThrough',
      title: 'Expiry Date',
      type: 'date',
      description: 'The date after which the posting is no longer valid.'
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'employmentType'
    }
  }
})
