// test-webhook.js
fetch('https://jasoneperkins-library-optimizer.jason-c11.workers.dev', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    _id: 'image-test12345',
    url: 'https://cdn.sanity.io/images/bghrocg0/production/b2f6efba98ab219a16fbd91ee2029bfb45882cd5-912x1004.png'
  })
}).then(async (res) => {
  console.log(res.status)
  console.log(await res.text())
})
