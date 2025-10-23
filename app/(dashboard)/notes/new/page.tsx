"use client"
import NoteEditor from '../../../../components/NoteEditor'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

export default function NewNotePage() {
  const router = useRouter()

  async function handleSave(data: { title?: string; content?: string; tags?: string[] }) {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: data.title || 'Untitled', content: data.content || '', tags: data.tags || [] })
    })
    if (!res.ok) {
      toast.error('Failed to create note')
      return
    }
    const note = await res.json()
    toast.success('Note created')
    router.push(`/notes/${note._id}/view`)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">New note</h1>
      <NoteEditor onSave={handleSave} />
    </div>
  )
}
