"use client"
import React from 'react'
import { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { useEffect } from 'react'

type Props = {
  onSearch?: (q: string) => void
  onFilter?: (tag: string) => void
  onSort?: (s: string) => void
  onCreate?: () => void
}

export default function NotesToolbar({ onSearch, onFilter, onCreate, onSort }: Props) {
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [sort, setSort] = useState('-updatedAt')

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch('/api/tags')
        if (!res.ok) return
        const json = await res.json()
        if (mounted) setTags(Array.isArray(json) ? json : [])
      } catch {
        // ignore
      }
    })()
    return () => { mounted = false }
  }, [])

  return (
    <div className="mb-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-6 items-center">
        <div className="col-span-1 sm:col-span-2 lg:col-span-3">
          <Input placeholder="Search notes..." value={q} onChange={(e) => { setQ(e.target.value); onSearch?.(e.target.value) }} />
        </div>

        <div className="col-span-1 sm:col-span-1 lg:col-span-1">
          <select className="w-full border rounded px-2 py-1" value={tag} onChange={(e) => { setTag(e.target.value); onFilter?.(e.target.value) }}>
            <option value="">All tags</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="col-span-1 sm:col-span-1 lg:col-span-1">
          <select className="w-full border rounded px-2 py-1" value={sort} onChange={(e) => { setSort(e.target.value); onSort?.(e.target.value) }}>
            <option value="-updatedAt">Newest</option>
            <option value="updatedAt">Oldest</option>
            <option value="title">Title A→Z</option>
            <option value="-title">Title Z→A</option>
          </select>
        </div>

        <div className="col-span-1 sm:col-span-1 lg:col-span-1 flex justify-end">
          <Button onClick={() => onCreate?.()}>Create note</Button>
        </div>
      </div>
    </div>
  )
}
