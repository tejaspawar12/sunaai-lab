import { useRouter } from 'next/router'
import Link from 'next/link'

export default function ProjectDetail() {
  const router = useRouter()
  const { id } = router.query

  if (!id || typeof id !== 'string') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Project not found
          </h1>
          <Link href="/projects" className="text-blue-600 hover:text-blue-800">
            ← Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const apiBase = process.env.NEXT_PUBLIC_API_BASE || '/proj'
  const iframeSrc = `${apiBase}/${id}/healthz`

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            href="/projects"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Projects
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {id.charAt(0).toUpperCase() + id.slice(1)} - Live API
          </h1>
          <p className="text-gray-600 mb-6">
            This is a placeholder view. Replace with real demo UI later.
          </p>
          
          <div className="border rounded-lg overflow-hidden">
            <iframe
              src={iframeSrc}
              className="w-full h-96 border-0"
              title={`${id} API Health Check`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
