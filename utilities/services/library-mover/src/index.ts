export interface Env {
  BUCKET: R2Bucket
  PUBLIC_DOMAIN: string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST' && request.method !== 'DELETE') {
      return new Response('Method not allowed', { status: 405 })
    }

    try {
      const payload = (await request.json()) as any
      const { sourceUrl, filename } = payload

      if (request.method === 'DELETE') {
        if (!filename) {
          return new Response('Missing: filename for deletion', { status: 400 })
        }

        let finalKey = filename
        if (!finalKey.includes('.')) {
          finalKey += '.webp' // We standardize all uploads to .webp
        }

        await env.BUCKET.delete(finalKey)
        return new Response(JSON.stringify({ deleted: finalKey }), {
          headers: { 'content-type': 'application/json' }
        })
      }

      if (!sourceUrl || !filename) {
        return new Response('Missing: sourceUrl or filename', {
          status: 400
        })
      }

      // 1. Fetch source asset - request WebP from Sanity to pre-optimize
      const optimizedUrl = new URL(sourceUrl)
      optimizedUrl.searchParams.set('fm', 'webp')
      optimizedUrl.searchParams.set('q', '80')
      optimizedUrl.searchParams.set('w', '2560')
      optimizedUrl.searchParams.set('h', '2560')
      optimizedUrl.searchParams.set('fit', 'max')

      const sourceRes = await fetch(optimizedUrl.toString())
      if (!sourceRes.ok) {
        throw new Error(`Failed to fetch source: ${sourceRes.statusText}`)
      }

      const blob = await sourceRes.blob()
      const contentType =
        sourceRes.headers.get('content-type') || 'application/octet-stream'

      // 2. Upload to R2
      // We append the extension if it's missing in the filename but present in the content-type
      let finalKey = filename
      if (!finalKey.includes('.')) {
        if (contentType.includes('webp')) finalKey += '.webp'
        else if (contentType.includes('jpeg')) finalKey += '.jpg'
        else if (contentType.includes('png')) finalKey += '.png'
      }

      await env.BUCKET.put(finalKey, blob, {
        httpMetadata: {
          contentType: contentType
        }
      })

      const publicUrl = `${env.PUBLIC_DOMAIN}/${finalKey}`

      return new Response(JSON.stringify({ url: publicUrl }), {
        headers: { 'content-type': 'application/json' }
      })
    } catch (err: any) {
      console.error('Mover Error:', err.message)
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { 'content-type': 'application/json' }
      })
    }
  }
}
