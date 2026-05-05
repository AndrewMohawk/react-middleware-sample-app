import Link from 'next/link'

export default function ProtectedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      <h1 className="text-3xl font-bold">Protected Page</h1>
      <p className="text-gray-600">
        You made it — your request had a valid <code className="font-mono">secretkey</code> header.
      </p>
      <Link href="/" className="text-blue-600 underline hover:text-blue-800">
        ← Home
      </Link>
    </main>
  )
}
