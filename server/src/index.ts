import express from 'express'
import mongoose from 'mongoose'
import { testRouter } from './routes/test/index.js'

const app = express()
const PORT = process.env.PORT || 3001
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27018/raven_test'

app.use(express.json())

// Test-only routes — never expose in production
if (process.env.NODE_ENV === 'test') {
  app.use('/api/test', testRouter)
}

async function start() {
  await mongoose.connect(MONGO_URI)
  console.log(`Connected to MongoDB at ${MONGO_URI}`)
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
}

start()
