import mongoose, { Schema, Document } from 'mongoose'

export interface INote extends Document {
  title: string
  content: string
  tags: string[]
  user: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const NoteSchema: Schema = new Schema<INote>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    tags: { type: [String], default: [] },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
)

export default mongoose.models.Note || mongoose.model<INote>('Note', NoteSchema)
