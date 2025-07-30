import { Schema, model } from 'mongoose'

const schema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    likes: {
      type: Number,
      default: 0,
    },
    likedBy: [{ type: Schema.Types.ObjectId, ref: 'user' }],
    createdAt: {
      type: Date,
    },
    author: {
      type: String,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
)

export default model('article', schema)
