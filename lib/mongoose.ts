import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env')
}

/**
 * Global is used here to maintain a cached connection across hot reloads in development.
 * This prevents connections growing exponentially during API route reloads.
 */
const globalWithMongoose = global as typeof globalThis & { _mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } }
const cached = globalWithMongoose._mongoose || { conn: null, promise: null }
if (!globalWithMongoose._mongoose) globalWithMongoose._mongoose = cached

async function connectToDatabase() {
  if (cached.conn) return cached.conn

  if (!cached.promise) {
  cached.promise = mongoose.connect(MONGODB_URI as string).then((m) => m)
  }
  cached.conn = await cached.promise
  return cached.conn
}

export default connectToDatabase
