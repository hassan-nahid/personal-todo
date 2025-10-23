"use client"
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import NotesToolbar from './NotesToolbar'
import NoteCard from './NoteCard'

type Note = {
  _id: string
  title: string
  content: string
  tags?: string[]
}

export default function NotesListClient() {
  const [notes, setNotes] = useState<Note[]>([])
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')
  const [sort, setSort] = useState('-updatedAt')
  const [loading, setLoading] = useState(false)
  const [unauthenticated, setUnauthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const qs = new URLSearchParams()
  if (query) qs.set('q', query)
  if (tag) qs.set('tag', tag)
  if (sort) qs.set('sort', sort)
        const res = await fetch('/api/notes?' + qs.toString())
        if (res.status === 401) {
          // Not signed in
          if (mounted) {
            setUnauthenticated(true)
            setNotes([])
          }
        } else if (!res.ok) {
          // Other error
          const err = await res.text()
          console.error('Error fetching notes:', err)
          if (mounted) setNotes([])
        } else {
          const json = await res.json()
          if (mounted) setNotes(Array.isArray(json) ? json : [])
        }
      } catch (e) {
        console.error(e)
        if (mounted) setNotes([])
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [query, tag, sort])

  async function handleDelete(id: string) {
    await fetch(`/api/notes/${id}`, { method: 'DELETE' })
    setNotes((s) => s.filter(n => n._id !== id))
  }

  function handleView(id: string) {
    router.push(`/notes/${id}/view`)
  }

  function handleEdit(id: string) {
    router.push(`/notes/${id}`)
  }

  return (
    <div>
      <NotesToolbar onSearch={setQuery} onFilter={setTag} onSort={setSort} onCreate={() => { router.push('/notes/new') }} />

      {loading ? (
        <div>Loading...</div>
      ) : unauthenticated ? (
        <div className="rounded border p-6 text-center">
          <p className="text-sm">You must be signed in to see your notes.</p>
          <div className="mt-3">
            <a href="/login" className="text-blue-600">Sign in</a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map(n => (
            <NoteCard key={n._id} id={n._id} title={n.title} content={n.content} tags={n.tags} onDelete={handleDelete} onView={handleView} onEdit={handleEdit} onFilter={setTag} />
          ))}
        </div>
      )}
      
    </div>
  )
}
