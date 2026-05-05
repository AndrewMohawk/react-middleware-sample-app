import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-24">
      <h1 className="text-3xl font-bold">Middleware Demo</h1>
      <nav className="flex gap-4">
        <Link
          href="/normal"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          /normal
        </Link>
        <Link
          href="/protected"
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          /protected
        </Link>
      </nav>
      <p className="text-sm text-gray-500">
        To access <code className="font-mono">/protected</code>, send header:{' '}
        <code className="font-mono">secretkey: punkaf</code>
      </p>
    </main>
  )
}
