import NotesListClient from '../../../components/NotesListClient'

export default function NotesIndexPage() {
  return (
    <main className="min-h-dvh">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-4">Notes</h1>
        <NotesListClient />
      </div>
    </main>
  )
}
