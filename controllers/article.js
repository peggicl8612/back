import { StatusCodes } from 'http-status-codes'
import article from '../models/article.js'
import validator from 'validator'

export const get = async (req, res) => {
  try {
    const userId = req.user?._id?.toString()
    const result = await article.find()
    const resultLiked = result.map((a) => ({
      ...a.toObject(),
      likes: a.likedBy.length,
      liked: userId ? a.likedBy.map((id) => id.toString()).includes(userId) : false,
    }))
    console.log('resultLiked', resultLiked)

    res.status(StatusCodes.OK).json({
      success: true,
      message: '',
      result: resultLiked,
    })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'serverError',
    })
  }
}

export const create = async (req, res) => {
  try {
    const result = await article.create({
      title: req.body.title,
      content: req.body.content,
      image: req.file?.path || '',
      author: req.user._id.toString(),
    })
    res.status(StatusCodes.OK).json({
      success: true,
      message: '',
      result,
    })
  } catch (error) {
    console.log(error)
    if (error.name === 'ValidationError') {
      const key = Object.keys(error.errors)[0]
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.errors[key].message,
      })
    }
  }
}

export const getId = async (req, res) => {
  try {
    const userId = req.user?._id?.toString()
    const result = await article.findById(req.params.id).orFail(new Error('NOT FOUND'))
    const resultObj = result.toObject()
    resultObj.likes = result.likedBy.length
    resultObj.liked = userId ? result.likedBy.map((id) => id.toString()).includes(userId) : false
    res.status(StatusCodes.OK).json({
      success: true,
      message: '',
      result: resultObj,
    })
  } catch (error) {
    console.log(error)
    if (error.name === 'CastError') {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'articleIdInvalid',
      })
    } else if (error.message === 'NOT FOUND') {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'articleNotFound',
      })
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'serverError',
      })
    }
  }
}

export const edit = async (req, res) => {
  try {
    /* const articleId = req.params.id
    const userId = req.user._id?.toString()

    const articleData = await article.findById(articleId).orFail(new Error('NOT FOUND')) */

    /*  if (articleData.author !== userId) {
      return res.status(StatusCodes.FORBIDDEN).json({
        success: false,
        message: 'permissionDenied',
      })
    } */

    const updateData = {
      title: req.body.title,
      content: req.body.content,
    }

    // 如果有上傳新圖片，則更新圖片路徑
    if (req.file) {
      updateData.image = req.file.path
    }

    const result = await article
      .findByIdAndUpdate(req.params.id, updateData, { new: true })
      .orFail(new Error('NOT FOUND'))

    res.status(StatusCodes.OK).json({
      success: true,
      message: '',
      result,
    })
  } catch (error) {
    console.log(error)
    if (error.name === 'CastError') {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'articleIdInvalid',
      })
    } else if (error.message === 'NOT FOUND') {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'articleNotFound',
      })
    } else if (error.name === 'ValidationError') {
      const key = Object.keys(error.errors)[0]
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.errors[key].message,
      })
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'serverError',
      })
    }
  }
}

export const like = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user._id

    if (!validator.isMongoId(id)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'IdInvalid',
      })
    }

    const updatedArticle = await article.findByIdAndUpdate(
      id,
      { $addToSet: { likedBy: userId } },
      { new: true },
    )
    if (!updatedArticle) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'articleNotFound',
      })
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'likeSuccess',
      likes: updatedArticle.likedBy.length,
    })
  } catch (error) {
    console.log('controller_article_like', error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'serverError',
    })
  }
}

export const unlike = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user._id

    if (!validator.isMongoId(id)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'IdInvalid',
      })
    }

    const updatedArticle = await article.findByIdAndUpdate(
      id,
      { $pull: { likedBy: userId } },
      { new: true },
    )

    if (!updatedArticle) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'articleNotFound',
      })
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'unlikeSuccess',
      likes: updatedArticle.likedBy.length,
    })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'serverError',
    })
  }
}
