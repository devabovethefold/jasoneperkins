export interface SeoPerson {
  _type: 'seoPerson'
  name: string
  jobTitle?: string
  description?: string
  image?: { asset: { url: string } }
  sameAs?: string[]
  knowsAbout?: string[]
  worksFor?: string
  awards?: string[]
}
