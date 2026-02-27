export interface SeoEvent {
  _type: 'SeoEvent'
  name: string
  startDate: string
  endDate?: string
  description?: string
  location?: string
  performer?: string
  image?: { asset: { url: string } }
}
