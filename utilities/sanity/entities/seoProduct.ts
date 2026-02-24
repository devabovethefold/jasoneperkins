import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'seoProduct',
  title: 'SEO Entity: Product',
  type: 'document',
  icon: () => '📦',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Product Description',
      type: 'text',
      rows: 4
    }),
    defineField({
      name: 'sku',
      title: 'SKU',
      type: 'string'
    }),
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'string'
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number'
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      initialValue: 'USD'
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: { hotspot: true }
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'brand',
      media: 'image'
    }
  }
})
