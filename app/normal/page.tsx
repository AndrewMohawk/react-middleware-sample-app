import Link from 'next/link'

export default function NormalPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      <h1 className="text-3xl font-bold">Normal Page</h1>
      <p className="text-gray-600">No middleware — anyone can access this.</p>
      <Link href="/" className="text-blue-600 underline hover:text-blue-800">
        ← Home
      </Link>
    </main>
  )
}
