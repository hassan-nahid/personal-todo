/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import connectToDatabase from '../../../lib/mongoose'
import Note from '../../../models/Note'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../../lib/auth'

export async function GET() {
  // req not needed; kept signature minimal
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectToDatabase()
  const tags = await Note.distinct('tags', { user: (session as any).user?.id })
  return NextResponse.json(tags || [])
}
