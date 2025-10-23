import SidebarClient from '../../components/SidebarClient'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/auth'
import { redirect } from 'next/navigation'

// Server layout: check authentication on the server and render the client sidebar
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  if (!session) {
    // Not authenticated — redirect to login
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SidebarClient />

      {/* Main Content */}
      <div className="lg:ml-72">
        <main className="p-6 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  )
}
