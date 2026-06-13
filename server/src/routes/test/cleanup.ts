import type { Request, Response } from 'express'
import mongoose from 'mongoose'

/**
 * POST /api/test/cleanup
 * Body: { story: string }
 *
 * Each story slug maps to a cleanup function that removes
 * only the data that story inserted — keeping tests isolated.
 */
export async function cleanupHandlers(req: Request, res: Response) {
  const { story } = req.body

  if (!story) {
    res.status(400).json({ error: 'story slug is required' })
    return
  }

  const cleaner = cleanups[story]

  if (!cleaner) {
    res.status(404).json({ error: `No cleanup defined for story: ${story}` })
    return
  }

  try {
    await cleaner()
    res.json({ ok: true })
  } catch (err) {
    console.error(`Cleanup error for story "${story}":`, err)
    res.status(500).json({ error: 'Cleanup failed' })
  }
}

const cleanups: Record<string, () => Promise<void>> = {
  // Example:
  // 'user-can-login': async () => {
  //   const db = mongoose.connection.db!
  //   await db.collection('users').deleteMany({ email: 'test@example.com' })
  // },
}
