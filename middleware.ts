import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const secretKey = request.headers.get('secretkey')

  if (secretKey !== 'punkaf') {
    return new NextResponse('Forbidden: missing or invalid secretkey header', {
      status: 403,
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/protected/:path*',
}
