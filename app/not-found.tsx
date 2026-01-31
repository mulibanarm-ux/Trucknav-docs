import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-2xl text-slate-600 mb-8">Page not found</p>
      <Link href="/" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Go home
      </Link>
    </div>
  )
}
