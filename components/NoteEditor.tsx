'use client'
import { useEffect, useRef, useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

type Props = {
  initial?: { title?: string; content?: string; tags?: string[] }
  onSave: (data: { title?: string; content?: string; tags?: string[] }) => Promise<void> | void
}

export default function NoteEditor({ initial, onSave }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [tagsInput, setTagsInput] = useState((initial?.tags || []).join(','))
  const [saving, setSaving] = useState(false)
  const editableRef = useRef<HTMLDivElement | null>(null)

  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUL, setIsUL] = useState(false)
  const [isOL, setIsOL] = useState(false)

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault()
    setSaving(true)
    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean)
    try {
      await onSave({ title, content, tags })
    } finally {
      setSaving(false)
    }
  }

  function saveSelection(): Range | null {
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return null
    return sel.getRangeAt(0).cloneRange()
  }

  function restoreSelection(range: Range | null) {
    if (!range) return
    const sel = window.getSelection()
    if (!sel) return
    sel.removeAllRanges()
    sel.addRange(range)
  }

  function exec(command: string, value?: string) {
    const range = saveSelection()
    try {
      if (editableRef.current && document.activeElement !== editableRef.current) {
        editableRef.current.focus()
        restoreSelection(range)
      }
      document.execCommand(command, false, value)
      setContent(editableRef.current?.innerHTML ?? '')
      updateToolbarState()
    } catch {
      // ignore
    }
  }

  function updateToolbarState() {
    try {
      setIsBold(Boolean(document.queryCommandState('bold')))
      setIsItalic(Boolean(document.queryCommandState('italic')))
      const sel = window.getSelection()
      let inUL = false
      let inOL = false
      if (sel && sel.anchorNode) {
        let node: Node | null = sel.anchorNode
        while (node && node !== document.body) {
          if (node.nodeName === 'UL') inUL = true
          if (node.nodeName === 'OL') inOL = true
          node = node.parentNode
        }
      }
      setIsUL(inUL)
      setIsOL(inOL)
    } catch {}
  }

  useEffect(() => {
    setTitle(initial?.title ?? '')
    setContent(initial?.content ?? '')
    setTagsInput((initial?.tags || []).join(','))
  }, [initial?.title, initial?.content, initial?.tags])

  useEffect(() => {
    if (editableRef.current) {
      editableRef.current.innerHTML = initial?.content ?? ''
    }
  }, [initial?.content])

  useEffect(() => {
    const handler = () => updateToolbarState()
    document.addEventListener('selectionchange', handler)
    return () => document.removeEventListener('selectionchange', handler)
  }, [])

  function handleInput(e: React.FormEvent) {
    const html = (e.target as HTMLElement).innerHTML
    setContent(html)
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault()
    const text = e.clipboardData.getData('text/plain')
    document.execCommand('insertText', false, text)
    setTimeout(() => setContent(editableRef.current?.innerHTML ?? ''), 0)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title */}
      <div>
        <Input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="font-semibold text-lg"
        />
      </div>

      {/* Toolbar */}
      <div className="p-2 border rounded bg-gray-50 flex flex-wrap gap-2">
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('bold') }}
          className={`px-2 py-1 rounded hover:bg-gray-100 font-bold ${isBold ? 'bg-gray-200' : ''}`}
        >B</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('italic') }}
          className={`px-2 py-1 rounded hover:bg-gray-100 italic ${isItalic ? 'bg-gray-200' : ''}`}
        >I</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('insertUnorderedList') }}
          className={`px-2 py-1 rounded hover:bg-gray-100 ${isUL ? 'bg-gray-200' : ''}`}
        >• UL</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('insertOrderedList') }}
          className={`px-2 py-1 rounded hover:bg-gray-100 ${isOL ? 'bg-gray-200' : ''}`}
        >1. OL</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('formatBlock', 'H2') }}
          className="px-2 py-1 rounded hover:bg-gray-100 font-semibold"
        >H2</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('formatBlock', 'H3') }}
          className="px-2 py-1 rounded hover:bg-gray-100 font-semibold"
        >H3</button>

        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('removeFormat') }}
          className="px-2 py-1 rounded hover:bg-gray-100 text-gray-500"
        >Clear</button>
      </div>

      {/* Content */}
      <div className="border rounded">
        <div
          ref={editableRef}
          contentEditable
          suppressContentEditableWarning
          className="p-3 min-h-[250px] bg-white focus:outline-none leading-relaxed space-y-2"
          onInput={handleInput}
          onKeyUp={updateToolbarState}
          onMouseUp={updateToolbarState}
          onPaste={handlePaste}
          aria-label="Note content editor"
        />
      </div>

      {/* Tags */}
      <div>
        <Input
          placeholder="Tags (comma separated)"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
        />
      </div>

      {/* Save */}
      <div>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </form>
  )
}
