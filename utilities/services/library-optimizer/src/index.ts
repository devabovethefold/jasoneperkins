import { createClient } from '@sanity/client'

export interface Env {
  GEMINI_API_KEY: string
  SANITY_PROJECT_ID: string
  SANITY_DATASET: string
  SANITY_LIBRARY_OPTIMIZER: string
  MOVER_SERVICE: Fetcher
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    // Handle Webhook Deletions
    if (url.pathname === '/delete' && request.method === 'POST') {
      try {
        const payload = (await request.json()) as any
        const data = payload.body || payload
        const originalFilename = data.originalFilename

        if (!originalFilename) {
          return new Response('Invalid payload: missing originalFilename', {
            status: 400
          })
        }

        const moverRes = await env.MOVER_SERVICE.fetch('http://internal/', {
          method: 'DELETE',
          body: JSON.stringify({ filename: originalFilename })
        })

        if (!moverRes.ok) {
          throw new Error(`Mover failed: ${await moverRes.text()}`)
        }

        return new Response(
          JSON.stringify({ success: true, deleted: originalFilename }),
          {
            headers: { 'content-type': 'application/json' }
          }
        )
      } catch (err: any) {
        console.error('Delete Route Error:', err.message)
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'content-type': 'application/json' }
        })
      }
    }

    // Default Webhook Creation / Update Route
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 })
    }

    try {
      const payload = (await request.json()) as any
      const data = payload.body || payload

      // Extract document ID and image URL
      // Sanity webhooks can send different payload structures depending on the projection
      const docId = data._id || data.documentId
      const imageUrl =
        data.url || (data.image && data.image.asset && data.image.asset.url)

      if (!docId || !imageUrl) {
        return new Response('Invalid payload: missing docId or imageUrl', {
          status: 400
        })
      }

      // 1. Fetch source image
      const imageResp = await fetch(imageUrl)
      if (!imageResp.ok)
        throw new Error(`Failed to fetch source image: ${imageResp.statusText}`)
      const imageData = await imageResp.arrayBuffer()

      // Convert to Base64 for Gemini
      const base64Image = btoa(
        new Uint8Array(imageData).reduce(
          (data, byte) => data + String.fromCharCode(byte),
          ''
        )
      )

      // 2. Call Gemini API for analysis
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`
      const geminiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Analyze this photo for a professional portfolio website. Provide a professional, SEO-friendly alt text description and a concise 4-6 word filename (lowercase, hyphens, no extension). Return as JSON: { "alt": "...", "filename": "..." }'
                },
                { inlineData: { mimeType: 'image/jpeg', data: base64Image } }
              ]
            }
          ],
          generationConfig: {
            response_mime_type: 'application/json'
          }
        })
      })

      if (!geminiRes.ok) {
        const errorText = await geminiRes.text()
        throw new Error(`Gemini API Failed: ${geminiRes.status} ${errorText}`)
      }

      const geminiData = (await geminiRes.json()) as any
      const aiResponse = JSON.parse(
        geminiData.candidates[0].content.parts[0].text
      )

      const cleanAiName = aiResponse.filename
        .replace(/\.[^/.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      const uniqueId = docId
        .replace('image-', '')
        .replace('drafts.', '')
        .substring(0, 6)

      const finalFilename = `${cleanAiName}-${uniqueId}`
      const finalAlt = aiResponse.alt

      // 3. Move to R2 via Mover Service
      const moverRes = await env.MOVER_SERVICE.fetch('http://internal/', {
        method: 'POST',
        body: JSON.stringify({
          sourceUrl: imageUrl,
          filename: finalFilename
        })
      })

      if (!moverRes.ok) {
        throw new Error(`Mover failed: ${await moverRes.text()}`)
      }

      const { url: finalR2Url } = (await moverRes.json()) as any

      // 4. Update Sanity
      const sanity = createClient({
        projectId: env.SANITY_PROJECT_ID,
        dataset: env.SANITY_DATASET,
        token: env.SANITY_LIBRARY_OPTIMIZER,
        useCdn: false,
        apiVersion: '2024-02-15'
      })

      // Patch the document that triggered the webhook (the asset)
      await sanity
        .patch(docId)
        .set({
          altText: finalAlt,
          // originalFilename is the field Sanity uses for the asset name in the Studio
          originalFilename: finalFilename,
          // title and label are often used by media plugins
          title: finalFilename,
          label: finalFilename,
          isProcessed: true
        })
        .commit()

      // Sanity's GraphQL API cannot natively query custom fields on imageAssets.
      // We must patch the parent document that references this imageAsset and set the altText/cdnUrl there.
      const query = `*[references($id)]`
      const referencingDocs = await sanity.fetch(query, { id: docId })

      // For every document that references this image asset, we need to find the specific CustomImage object
      // and patch its cdnUrl and altText properties so GraphQL can query them.
      for (const doc of referencingDocs) {
        if (!doc.content) continue

        // Content is an array of Sections containing an array of images
        const updatedContent = doc.content.map((section: any) => {
          if (!section.images) return section

          return {
            ...section,
            images: section.images.map((image: any) => {
              if (image.asset && image.asset._ref === docId) {
                return {
                  ...image,
                  cdnUrl: finalR2Url,
                  altText: finalAlt
                }
              }
              return image
            })
          }
        })

        await sanity.patch(doc._id).set({ content: updatedContent }).commit()
      }

      return new Response(
        JSON.stringify({
          success: true,
          filename: finalFilename,
          alt: finalAlt,
          url: finalR2Url
        }),
        { headers: { 'content-type': 'application/json' } }
      )
    } catch (err: any) {
      console.error('Worker Error:', err.message)
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { 'content-type': 'application/json' }
      })
    }
  }
}
