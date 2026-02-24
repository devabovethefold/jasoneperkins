export interface SeoProduct {
  _type: 'seoProduct'
  name: string
  description?: string
  sku?: string
  brand?: string
  price?: number
  currency?: string
  image?: { asset: { url: string } }
}
