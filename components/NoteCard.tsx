"use client"
import React, { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { Button } from './ui/button'
import { Eye, Pencil, Trash2 } from 'lucide-react'

type Props = {
  id: string
  title?: string
  content?: string
  tags?: string[]
  onDelete?: (id: string) => void
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onFilter?: (tag: string) => void
}
export default function NoteCard({ id, title, content, tags, onDelete, onView, onEdit, onFilter }: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  return (
    <div className="group relative border rounded-xl p-4 shadow-sm hover:shadow-md transition-all bg-white hover:bg-gray-50">
      <div className="flex flex-col h-full justify-between">
        <div>
          <h3 className="font-semibold text-lg mb-2 text-gray-800 truncate">{title || 'Untitled Note'}</h3>
          <p className="text-sm text-gray-600 line-clamp-3">{content?.replace(/<[^>]+>/g, '').slice(0, 180) || 'No content yet...'}</p>
        </div>
        <div>
          {/* tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {tags?.map(t => (
              <button key={t} type="button" onClick={() => onFilter?.(t)} className="text-xs px-2 py-0.5 bg-gray-100 rounded hover:bg-gray-200">#{t}</button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4 opacity-100 md:opacity-100 md:group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="outline" onClick={() => onView?.(id)}>
              <Eye className="w-4 h-4 mr-1" /> View
            </Button>
            <Button size="sm" onClick={() => onEdit?.(id)}>
              <Pencil className="w-4 h-4 mr-1" /> Edit
            </Button>
            <Button size="sm" variant="destructive" onClick={() => setConfirmOpen(true)}>
              <Trash2 className="w-4 h-4 mr-1" /> Delete
            </Button>
            <ConfirmDialog open={confirmOpen} title="Delete note" description="Are you sure you want to delete this note? This action cannot be undone." onCancel={() => setConfirmOpen(false)} onConfirm={() => { setConfirmOpen(false); onDelete?.(id) }} />
          </div>
        </div>
      </div>
    </div>
  )
}
