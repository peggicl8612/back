// 建立一個 counter collection，管理各種 model 的自增 ID
const mongoose = require('mongoose')
const counterSchema = new mongoose.Schema({
  _id: String, // 例如 'comment'
  seq: { type: Number, default: 0 },
})

const Counter = mongoose.model('Counter', counterSchema)

// 建立你的 comment schema
const commentSchema = new mongoose.Schema(
  {
    id: Number, // 額外定義的數字 ID
    content: String,
    article: mongoose.Schema.Types.ObjectId,
    author: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true },
)

// 在儲存前取得自增 ID
commentSchema.pre('save', async function (next) {
  if (this.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      'comment',
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    )
    this.id = counter.seq
  }
  next()
})

module.exports = mongoose.model('Counter', counterSchema)
