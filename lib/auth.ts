/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcrypt'
import connectToDatabase from './mongoose'
import User from '../models/User'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials: any) {
        console.log('[nextauth] authorize called with', { email: credentials?.email })
        if (!credentials) {
          console.log('[nextauth] no credentials provided')
          return null
        }
        await connectToDatabase()
        const user = await User.findOne({ email: credentials.email })
        if (!user) {
          console.log('[nextauth] user not found for', credentials.email)
          return null
        }
        const isValid = await bcrypt.compare(credentials.password, user.password)
        console.log('[nextauth] password valid?', isValid)
        if (!isValid) return null
        console.log('[nextauth] authorize success for', credentials.email)
        return { id: user._id.toString(), email: user.email, name: user.name }
      }
    }) as any
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, user }) {
      // avoid spreading token (it may have circular or non-enumerable props)
      console.log('[nextauth] jwt callback', { tokenType: typeof token, hasUser: !!user })
      // first time jwt callback is run, user object will be available
      if (user) {
        token.id = (user as any).id
        token.name = (user as any).name
        token.email = (user as any).email
      }
      return token
    },
    async session({ session, token }) {
      // Be defensive: token can be a string in some cases; only read properties if it's an object
      console.log('[nextauth] session callback', { tokenType: typeof token })
      if (token && typeof token === 'object') {
        ;(session.user as any).id = (token as any).id
        ;(session.user as any).name = (token as any).name
        ;(session.user as any).email = (token as any).email
      }
      return session
    }
  },
  pages: { signIn: '/login' },
  secret: process.env.NEXTAUTH_SECRET
}
