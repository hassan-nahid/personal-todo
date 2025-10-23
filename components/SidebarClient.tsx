"use client"

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import {
  X,
  LogOut,
  NotebookPen,
} from 'lucide-react'
import { signOut } from 'next-auth/react'

const navigationItems = [
  { name: 'Notes', href: '/notes', icon: NotebookPen },
]

export default function SidebarClient() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <>
      {/* Mobile toggle button */}
      <button
        aria-label="Open sidebar"
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow lg:hidden"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 from-blue-500 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-md" style={{ width: '40px', height: '40px' }}>
              <Image src="/next.svg" width={24} height={24} alt="Logo" style={{ width: 'auto', height: 'auto' }} unoptimized />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Note Dashboard</h1>
              <p className="text-xs text-gray-500">by {session?.user?.name ?? 'Your Name'}</p>
            </div>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navigationItems.map(({ name, href, icon: Icon }) => {
            const active = pathname === href || pathname?.startsWith(href)
            return (
              <Link
                key={name}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg border transition ${
                  active
                    ? 'bg-blue-100 text-blue-700 border-blue-200'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 border-transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:text-red-600 hover:bg-red-100 w-full text-left rounded-lg"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
