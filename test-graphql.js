;(async () => {
  const query = `
    query GetPage($slug: String!) {
      allPage(where: { info: { slug: { current: { eq: $slug } } } }) {
        content {
          ... on Section {
            images {
              asset {
                _id
                url
                cdnUrl
                altText
              }
            }
          }
        }
      }
    }
  `
  try {
    const res = await fetch(
      'https://bghrocg0.api.sanity.io/v1/graphql/production/default',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { slug: 'index' } })
      }
    )
    const json = await res.json()
    console.log(JSON.stringify(json, null, 2))
  } catch (err) {
    console.error(err)
  }
})()
