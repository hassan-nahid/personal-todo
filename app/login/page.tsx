"use client"
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Use NextAuth redirect flow. NextAuth will perform the redirect server-side and set cookies.
    await signIn('credentials', { redirect: true, callbackUrl: '/notes', email, password })
    // When redirect is successful, the browser will navigate away. If signIn fails,
    // NextAuth typically redirects back to the sign-in page with an error query param.
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label className='mb-2'>Email</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
            </div>
            <div>
              <Label className='mb-2'>Password</Label>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
            </div>
            <div>
              <Button type="submit" className="w-full">{loading ? 'Signing in...' : 'Sign in'}</Button>
            </div>
            <div className="text-sm text-center">
              <Link href="/register" className="text-blue-600">Don&apos;t have an account? Register</Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
