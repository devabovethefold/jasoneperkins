import { sanityClient } from 'sanity:client'

export const fetchGraphQL = async <T>(
  query: string,
  variables = {}
): Promise<T> => {
  const { projectId, dataset } = sanityClient.config()
  const url = `https://${projectId}.api.sanity.io/v1/graphql/${dataset}/default`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query, variables })
  })

  const json = await response.json()
  if (json.errors) {
    console.error('GraphQL Errors:', json.errors)
    throw new Error(`GraphQL Error: ${json.errors[0].message}`)
  }
  return json.data
}
