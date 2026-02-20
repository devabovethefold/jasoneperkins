import { getPublishedId } from 'sanity';

export async function isUnique(
  slug: string,
  context: any
) {
  const { document, getClient } = context;
  const client = getClient({ apiVersion: '2025-02-19' }) as any;
  const id = document?._id;

  if (!id || !slug?.current) {
    return true;
  }

  const { projectId, dataset } = client.config();
  const publishedId = getPublishedId(id);
  
  const query = `
    query CheckSlug($slug: String!) {
      allPage(where: { slug: { current: { eq: $slug } } }) {
        _id
      }
    }
  `;

  try {
    const response = await fetch(`https://${projectId}.api.sanity.io/v1/graphql/${dataset}/default`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { slug: slug?.current }
      })
    });

    const json = await response.json();
    const matches = json.data?.allPage || [];
 
    const otherMatches = matches.filter((match: any) => 
      getPublishedId(match._id) !== publishedId
    );

    return otherMatches.length === 0;
  } catch (error) {
    console.error('Error checking slug uniqueness with GraphQL:', error);
    return true;
  }
}