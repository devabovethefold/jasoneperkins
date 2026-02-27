export interface SeoProject {
  _type: 'SeoProject'
  name: string
  client?: string
  category?: string
  description?: string
  completionDate?: string
  image?: { asset: { url: string } }
  url?: string
}
