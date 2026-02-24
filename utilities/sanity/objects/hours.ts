import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hours',
  title: 'Hours',
  type: 'object',
  fields: [
    defineField({
      name: 'days',
      title: 'Days of Week',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ]
      }
    }),
    defineField({
      name: 'opens',
      title: 'Opens (e.g., 09:00)',
      type: 'string'
    }),
    defineField({
      name: 'closes',
      title: 'Closes (e.g., 17:00)',
      type: 'string'
    })
  ]
})
