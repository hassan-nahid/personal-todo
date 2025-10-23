/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import connectToDatabase from '../../../../lib/mongoose'
import Note from '../../../../models/Note'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../../../lib/auth'
import sanitizeHtml from 'sanitize-html'

export async function GET(req: NextRequest, context: any) {
  const params = (await context.params) as { id: string }
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectToDatabase()
  const note = await Note.findById(params.id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (note.user.toString() !== (session as any).user?.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  return NextResponse.json(note)
}

export async function PUT(req: NextRequest, context: any) {
  const params = (await context.params) as { id: string }
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const { title, content, tags } = body
  await connectToDatabase()
  const note = await Note.findById(params.id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (note.user.toString() !== (session as any).user?.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  if (title) note.title = title
  if (content) note.content = sanitizeHtml(content, { allowedTags: sanitizeHtml.defaults.allowedTags.concat([ 'img' ]) })
  if (tags) note.tags = tags
  await note.save()
  return NextResponse.json(note)
}

export async function DELETE(req: NextRequest, context: any) {
  const params = (await context.params) as { id: string }
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectToDatabase()
  const note = await Note.findById(params.id)
  if (!note) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (note.user.toString() !== (session as any).user?.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  await note.deleteOne()
  return NextResponse.json({ success: true })
}
