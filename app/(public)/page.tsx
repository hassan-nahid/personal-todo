import Link from 'next/link'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'

export default function Home() {
  return (
    <main className="min-h-screen from-slate-50 via-white to-sky-50">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Focus on ideas, not the app.</h1>
            <p className="text-lg text-slate-700 mb-6">Capture rich notes, organize with tags, and find them instantly. Built for clarity and speed.</p>
            <div className="flex gap-3">
              <Link href="/register"><Button>Get Started — Free</Button></Link>
              <Link href="/login"><Button variant="outline">Sign in</Button></Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="text-sm text-slate-600">
                <strong className="block font-semibold">Secure</strong>
                Encrypted passwords & secure sessions
              </div>
              <div className="text-sm text-slate-600">
                <strong className="block font-semibold">Fast</strong>
                Instant search across content and tags
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <Card className="mx-auto max-w-md ring-1 ring-slate-100">
              <CardHeader>
                <CardTitle>Example note</CardTitle>
                <CardDescription>A quick preview of the editor output</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <h3 className="text-lg">Meeting notes</h3>
                  <p>Discuss launch timeline and action items. Add tags like <span className="px-2 py-1 bg-slate-100 rounded">Work</span> and <span className="px-2 py-1 bg-slate-100 rounded">Ideas</span>.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Why people love it</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent>
                <h4 className="font-semibold mb-2">Rich formatting</h4>
                <p className="text-sm text-slate-600">Powerful editor with lists, bold, italics and image embeds.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h4 className="font-semibold mb-2">Organize with tags</h4>
                <p className="text-sm text-slate-600">Create multi-tag categories and filter quickly.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h4 className="font-semibold mb-2">Search instantly</h4>
                <p className="text-sm text-slate-600">Full text search across titles, content and tags.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  )
}