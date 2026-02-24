import type { APIRoute } from 'astro'
import { fetchIdentity } from '@utilities/sanity/queries/identity'

export const GET: APIRoute = async () => {
  const identity = await fetchIdentity()

  const manifest = {
    short_name: identity?.shortName || identity?.name || 'App',
    name: identity?.name || 'Jason E. Perkins App',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: '/icon.png', // Assuming icon.png is large enough or you have a 512x512 fallback
        sizes: '512x512',
        type: 'image/png'
      }
    ],
    start_url: '/?utm_source=homescreen',
    display: 'standalone',
    background_color: '#fafafa',
    theme_color: '#fafafa'
  }

  return new Response(JSON.stringify(manifest), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8'
    }
  })
}
