;(async () => {
  const url =
    'https://assets.jasoneperkins.com/joyful-siblings-hug-bench-9526aa.webp'
  console.log('Fetching:', url)
  try {
    const response = await fetch(url)
    console.log('Status:', response.status)
    console.log('Content-Type:', response.headers.get('content-type'))
    console.log('Content-Length:', response.headers.get('content-length'))
  } catch (err) {
    console.error(err)
  }
})()
