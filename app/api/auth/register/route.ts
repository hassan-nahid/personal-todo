import { NextResponse } from 'next/server'
import connectToDatabase from '../../../../lib/mongoose'
import User from '../../../../models/User'
import bcrypt from 'bcrypt'

export async function POST(req: Request) {
  try {
    const body = await req.json()
  const { email, password, name } = body
  if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    await connectToDatabase()
    const existing = await User.findOne({ email })
    if (existing) return NextResponse.json({ error: 'User exists' }, { status: 409 })
    const hashed = await bcrypt.hash(password, 10)
  const user = await User.create({ email, password: hashed, name })
  return NextResponse.json({ id: user._id, email: user.email, name: user.name })
  } catch (err) {
    // log for server debugging
  console.error('Registration error', err)
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 })
  }
}
