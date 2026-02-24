export interface SeoEvent {
  _type: 'seoEvent'
  name: string
  startDate: string
  endDate?: string
  description?: string
  location?: string
  performer?: string
  image?: { asset: { url: string } }
}
