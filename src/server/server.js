const express = require('express')
const app = express()
const port = 3004

app.use(express.json())

app.get('/api/featured', (req,res) => {
  // sample featured payload
  res.json([
    { id: 'f1', title: 'Ocean Drift', artist: 'Sea Collective', moodTags: ['calm','focus'], bpmRange: { low: 30, high: 45 } },
    { id: 'f2', title: 'Night Drive', artist: 'Synth Roads', moodTags: ['energetic'], bpmRange: { low: 95, high: 120 } }
  ])
})

app.listen(port, ()=> console.log(`Server listening at http://localhost:${port}`))
