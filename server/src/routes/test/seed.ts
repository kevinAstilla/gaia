import type { Request, Response } from 'express'
import mongoose from 'mongoose'

/**
 * POST /api/test/seed
 * Body: { story: string }
 *
 * Each story slug maps to a seed function that inserts the data
 * that story's tests need. Returns the inserted IDs so tests
 * can reference them without hardcoding.
 */
export async function seedHandlers(req: Request, res: Response) {
  const { story } = req.body

  if (!story) {
    res.status(400).json({ error: 'story slug is required' })
    return
  }

  const seeder = seeds[story]

  if (!seeder) {
    res.status(404).json({ error: `No seed defined for story: ${story}` })
    return
  }

  try {
    const result = await seeder()
    res.json(result)
  } catch (err) {
    console.error(`Seed error for story "${story}":`, err)
    res.status(500).json({ error: 'Seed failed' })
  }
}

// Add a seed function here for each user story that needs DB data.
// Return an object of IDs/values that tests will need to reference.
const seeds: Record<string, () => Promise<Record<string, string>>> = {
  // Example:
  // 'user-can-login': async () => {
  //   const db = mongoose.connection.db!
  //   const result = await db.collection('users').insertOne({
  //     email: 'test@example.com',
  //     password: 'hashed-password',
  //   })
  //   return { userId: result.insertedId.toString() }
  // },
}
