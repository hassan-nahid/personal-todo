/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from './ui/button'

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="w-full border-b bg-white/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">NoteWave</Link>
        <div>
          {!session ? (
            <Link href="/login"><Button>Login</Button></Link>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm">{(session.user as any)?.name || session.user?.email}</span>
              <Link href={"/notes"}> <Button >Notes</Button></Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
