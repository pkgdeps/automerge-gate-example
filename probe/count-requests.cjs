// Preloaded into the gate's node process (NODE_OPTIONS) to count its API requests.
const dc = require('node:diagnostics_channel')
const counts = {}
dc.subscribe('undici:request:create', ({ request }) => {
  const path = request.path.split('?')[0].replace(/[0-9a-f]{40}/, ':sha').replace(/runs\/\d+/, 'runs/:id')
  const key = `${request.method} ${path}`
  counts[key] = (counts[key] ?? 0) + 1
})
process.on('exit', () => {
  for (const [k, v] of Object.entries(counts)) console.log(`API-REQUESTS ${v} ${k}`)
})
