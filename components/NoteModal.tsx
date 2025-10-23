'use client'
import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'

type Props = {
    open: boolean
    onClose: () => void
    title?: string
    content?: string
}

export default function NoteModal({ open, onClose, title, content }: Props) {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
            let raf = 0
            let mounted = true
            if (open) {
                // schedule visible to true on next frame to allow CSS transitions without causing synchronous setState
                raf = window.requestAnimationFrame(() => {
                    if (mounted) setVisible(true)
                })
                } else {
                    // schedule hide on next frame to avoid synchronous setState in effect
                    raf = window.requestAnimationFrame(() => {
                        if (mounted) setVisible(false)
                    })
                }
            return () => {
                mounted = false
                if (raf) window.cancelAnimationFrame(raf)
            }
    }, [open])

    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center transition-all">
            {/* Overlay */}
            <div
                className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'
                    }`}
                onClick={onClose}
            ></div>

            {/* Modal content */}
            <div
                className={`bg-white rounded-xl shadow-lg p-6 z-10 max-w-2xl w-full transform transition-all duration-300 ${visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                    }`}
            >
                <div className="flex items-center justify-between mb-4 border-b pb-2">
                    <h2 className="text-lg font-semibold text-gray-800">{title || 'Untitled Note'}</h2>
                    <button
                        onClick={onClose}
                        className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div
                    className="prose prose-sm max-h-[60vh] overflow-auto text-gray-700"
                    dangerouslySetInnerHTML={{ __html: content || '<p>No content available.</p>' }}
                />
            </div>
        </div>
    )
}
