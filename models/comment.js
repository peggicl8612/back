import { Schema, model } from 'mongoose'

const schema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    article: {
      type: Schema.Types.ObjectId,
      ref: 'article',
      required: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'users',
      required: true,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
)

export default model('comment', schema)
