const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || 'bghrocg0'
const dataset = process.env.PUBLIC_SANITY_DATASET || 'production'
const url = `https://${projectId}.api.sanity.io/v1/graphql/${dataset}/default`

const query = `
  query GetPage {
    allPage(where: { info: { slug: { current: { eq: "index" } } } }) {
      _id
      content {
        ... on Section {
          role
          images {
            asset {
              url
            }
            cdnUrl
          }
        }
      }
    }
  }
`

async function run() {
  console.log('Querying GraphQL:', url)
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query })
  })

  const json = await response.json()
  if (json.errors) {
    console.error('GraphQL Errors:', JSON.stringify(json.errors, null, 2))
  } else {
    console.log(JSON.stringify(json.data, null, 2))
  }
}

run()
