import { createClient } from '@sanity/client'

const sanity = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'bghrocg0',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  token: process.env.SANITY_LIBRARY_OPTIMIZER, // Ensure this has write access
  useCdn: false,
  apiVersion: '2024-02-15'
})

const WEBHOOK_URL =
  'https://jasoneperkins-library-optimizer.jason-c11.workers.dev'

async function processUnprocessedImages() {
  console.log('Fetching unprocessed images from Sanity...')

  // Query all image assets that don't have isProcessed: true
  // and have a valid URL
  const query = `*[_type == "sanity.imageAsset" && defined(url) && isProcessed != true] {
    _id,
    url
  }`

  try {
    const images = await sanity.fetch(query)

    if (images.length === 0) {
      console.log('✅ No unprocessed images found. Everything is up to date.')
      return
    }

    console.log(
      `Found ${images.length} images to process. Beginning upload pipeline...`
    )

    for (const img of images) {
      console.log(`\n⏳ Processing: ${img._id}`)

      try {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            _id: img._id,
            url: img.url
          })
        })

        if (!response.ok) {
          const errorText = await response.text()
          console.error(
            `❌ Failed processing ${img._id}. Status: ${response.status} - ${errorText}`
          )
          continue
        }

        const data = await response.json()
        console.log(`✅ Success for ${img._id}:`, data.filename)

        // Wait 3 seconds between requests to avoid any rate limits from Gemini/Cloudflare free tiers
        await new Promise((resolve) => setTimeout(resolve, 3000))
      } catch (err) {
        console.error(`❌ Network error processing ${img._id}:`, err)
      }
    }

    console.log('\n🎉 Finished processing image queue!')
  } catch (error) {
    console.error('Failed to query Sanity:', error)
  }
}

// Ensure the token exists
if (!process.env.SANITY_LIBRARY_OPTIMIZER) {
  console.error(
    '❌ ERROR: SANITY_LIBRARY_OPTIMIZER environment variable is missing.'
  )
  console.error(
    'Please ensure your local .env file contains SANITY_LIBRARY_OPTIMIZER with write permissions.'
  )
  process.exit(1)
}

processUnprocessedImages()
