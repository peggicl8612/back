import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import { StatusCodes } from 'http-status-codes'
import routerArticle from './routers/article.js'
import routerComment from './routers/comment.js'
import routerUser from './routers/user.js'
import routerProduct from './routers/product.js'
import routerOrder from './routers/order.js'
import cors from 'cors'
import './passport.js'

mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log('資料庫連線成功')
  })
  .catch((error) => {
    console.log('資料庫連線失敗')
    console.log(error)
  })

const app = express()

app.use(cors())

app.use(express.json())
app.use((error, req, res, next) => {
  res.status(StatusCodes.BAD_REQUEST).json({
    success: false,
    message: 'requestFormatError',
  })
})

app.use('/article', routerArticle)
app.use('/', routerComment)
app.use('/user', routerUser)
app.use('/product', routerProduct)
app.use('/order', routerOrder)

app.listen(process.env.PORT || 4000, () => {
  console.log('伺服器啟動')
})
