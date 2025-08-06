import { Router } from 'express'
import * as article from '../controllers/article.js'
import * as auth from '../middlewares/auth.js'
import upload from '../middlewares/upload.js'

const router = Router()

// 文章
router.get('/', auth.jwt, article.get)
router.post('/', auth.jwt, upload, article.create)
router.patch('/:id', auth.jwt, upload, article.edit)
// router.get('/:id', article.getId) // 取得文章詳細內容
router.delete('/:id', auth.jwt, article.remove)

// 按讚與取消按讚
router.post('/:id/like', auth.jwt, article.like)
router.delete('/:id/like', auth.jwt, article.unlike)
export default router
