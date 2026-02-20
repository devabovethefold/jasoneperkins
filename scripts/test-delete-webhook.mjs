const testPayload = {
  _id: 'image-197dcf3042e8f062a1a8c57b8772eea3a9ed9a78-1200x675-jpg',
  originalFilename: 'anime-girl-thoughtful-portrait-197dcf'
}

async function testDelete() {
  console.log('Pinging Remote Cloudflare Delete Webhook...')
  const res = await fetch(
    'https://jasoneperkins-library-optimizer.jason-c11.workers.dev/delete',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testPayload)
    }
  )

  const text = await res.text()
  console.log('Status:', res.status)
  console.log('Response:', text)
}

testDelete()
