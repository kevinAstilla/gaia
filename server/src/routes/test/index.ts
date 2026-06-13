import { Router } from 'express'
import { seedHandlers } from './seed.js'
import { cleanupHandlers } from './cleanup.js'

export const testRouter = Router()

testRouter.post('/seed', seedHandlers)
testRouter.post('/cleanup', cleanupHandlers)
