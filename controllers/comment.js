import { StatusCodes } from 'http-status-codes'
import Comment from '../models/comment.js'
import Article from '../models/article.js'
import validator from 'validator'
import comment from '../models/comment.js'

// 取得某篇文章的所有留言
export const getAll = async (req, res) => {
  try {
    const articleId = req.params.id

    // 驗證文章是否存在
    const article = await Article.findById(articleId)
    if (!article) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: '文章不存在' })
    }

    const comments = await Comment.find({ article: articleId })
      .populate('author', 'username avatar') // 帶出使用者名稱與頭像
      .sort({ createdAt: -1 })

    return res.status(StatusCodes.OK).json(comments)
  } catch (error) {
    console.error(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: '伺服器錯誤' })
  }
}

// 新增留言
export const create = async (req, res) => {
  try {
    const articleId = req.params.id
    const { content } = req.body

    if (!content || validator.isEmpty(content.trim())) {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: '留言內容不得為空' })
    }

    const article = await Article.findById(articleId)
    if (!article) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: '文章不存在' })
    }

    const newComment = await Comment.create({
      content,
      article: articleId,
      author: req.user._id,
    })

    return res.status(StatusCodes.CREATED).json(newComment)
  } catch (error) {
    console.error(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: '新增留言失敗' })
  }
}

// 編輯留言（可加上權限驗證）
export const patch = async (req, res) => {
  try {
    const articleId = req.params.id
    const commentId = req.params.commentId
    const { content } = req.body

    const comment = await Comment.findOne({ _id: commentId, article: articleId })
    if (!comment) {
      return res.status(StatusCodes.NOT_FOUND).json({ message: '留言不存在' })
    }

    if (String(comment.author) !== String(req.user._id)) {
      return res.status(StatusCodes.FORBIDDEN).json({ message: '無權修改此留言' })
    }

    comment.content = content
    await comment.save()

    return res.status(StatusCodes.OK).json(comment)
  } catch (error) {
    console.error(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: '編輯留言失敗' })
  }
}

// 刪除自己的某則留言
export const remove = async (req, res) => {
  try {
    const { id } = req.params
    const commentId = req.params.commentId

    if (!validator.isMongoId(id)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'IdInvalid',
      })
    }
    const deleteComment = await comment.findByIdAndDelete({
      _id: commentId,
    })

    console.log('刪除的留言 id', deleteComment)

    if (!deleteComment) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'Comment Not Found',
      })
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'deleteSuccess',
    })
  } catch (error) {
    console.log('刪除留言失敗', error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'serverError',
    })
  }
}
