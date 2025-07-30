import { Router } from 'express'
import * as comment from '../controllers/comment'
import * as auth from '../middlewares/auth'

const router = Router()

router.get('/article/:id/comment', auth.jwt, comment.getAll)
router.post('/article/:id/comment', auth.jwt, comment.create)

export default router
