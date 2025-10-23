/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import connectToDatabase from '../../../lib/mongoose'
import Note from '../../../models/Note'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../../lib/auth'
import sanitizeHtml from 'sanitize-html'

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const search = url.searchParams.get('q') || ''
  const tag = url.searchParams.get('tag') || ''
  const sort = url.searchParams.get('sort') || '-updatedAt'

  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectToDatabase()
  const query: Record<string, any> = { user: (session as any).user?.id }
  if (search) query.$or = [
    { title: { $regex: search, $options: 'i' } },
    { content: { $regex: search, $options: 'i' } },
    { tags: { $in: [new RegExp(search, 'i')] } }
  ]
  if (tag) query.tags = tag

  const notes = await Note.find(query).sort(sort)
  return NextResponse.json(notes)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const { title, content, tags } = body
  if (!title || !content) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

  await connectToDatabase()
  const safeContent = sanitizeHtml(content, { allowedTags: sanitizeHtml.defaults.allowedTags.concat([ 'img' ]) })
  const note = await Note.create({ title, content: safeContent, tags: tags || [], user: (session as any).user?.id })
  return NextResponse.json(note)
}
