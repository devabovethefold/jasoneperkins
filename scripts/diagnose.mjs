import { createClient } from '@sanity/client'

const sanity = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'bghrocg0',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  useCdn: false, // Ensure we bypass Sanity's global edge network cache entirely
  apiVersion: '2024-02-15'
})

async function checkDoc() {
  const query = `*[_type == "page" && info.slug.current == "index"] {
    _id,
    content[] {
      _type,
      role,
      images[] {
        cdnUrl,
        altText,
        asset->{url, _id}
      }
    }
  }`

  console.log('Querying the live database without cache for page: index')
  const result = await sanity.fetch(query)
  console.log(JSON.stringify(result, null, 2))
}

checkDoc()
