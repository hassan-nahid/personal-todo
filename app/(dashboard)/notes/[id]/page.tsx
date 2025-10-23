/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import NoteEditor from '../../../../components/NoteEditor'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { toast } from 'react-hot-toast'

export default function EditNotePage() {
  const params = useParams()
  const id = params?.id as string
  const router = useRouter()
  const [initial, setInitial] = useState<any>(null)

  useEffect(() => {
    if (!id) return
    ;(async () => {
      const res = await fetch(`/api/notes/${id}`)
      if (!res.ok) {
        toast.error('Failed to load note')
        return
      }
  const note = await res.json()
  setInitial({ title: note.title, content: note.content, tags: note.tags || [] })
    })()
  }, [id])

  async function handleSave(data: { title?: string; content?: string; tags?: string[] }) {
    const res = await fetch(`/api/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: data.title, content: data.content, tags: data.tags || [] })
    })
    if (!res.ok) {
      toast.error('Failed to save')
      return
    }
    const note = await res.json()
    toast.success('Saved')
    router.push(`/notes/${note._id}/view`)
  }

  if (!initial) return <div>Loading...</div>

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Edit note</h1>
      <NoteEditor initial={initial} onSave={handleSave} />
    </div>
  )
}
