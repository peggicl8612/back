import { Router } from 'express'
import * as comment from '../controllers/comment.js'
import * as auth from '../middlewares/auth.js'

const router = Router()

router.get('/article/:id/comment', auth.jwt, comment.getAll)
router.post('/article/:id/comment', auth.jwt, comment.create)
router.patch('/article/:id/comment/:commentId', auth.jwt, comment.patch)
router.delete('/article/:id/comment/:commentId', auth.jwt, comment.remove)
export default router
