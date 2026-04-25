import { NextRequest, NextResponse } from 'next/server'
import { getAuthToken, verifyToken } from '@/lib/auth'

export const runtime = 'nodejs'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protected routes
  const protectedRoutes = ['/dashboard', '/api/profile']

  const isProtectedRoute = protectedRoutes.some(route =>
    pathname.startsWith(route)
  )

  if (isProtectedRoute) {
    const token = request.cookies.get('auth-token')?.value

    if (!token) {
      if (pathname.startsWith('/api')) {
        return NextResponse.json(
          { message: 'Avtentifikatsiya talab etiladi' },
          { status: 401 }
        )
      }
      return NextResponse.redirect(new URL('/login', request.url))
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      if (pathname.startsWith('/api')) {
        return NextResponse.json(
          { message: 'Noto\'g\'ri token' },
          { status: 401 }
        )
      }
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // Redirect authenticated users from login/register pages
  const authRoutes = ['/login', '/register']
  const isAuthRoute = authRoutes.some(route =>
    pathname.startsWith(route)
  )

  if (isAuthRoute) {
    const token = request.cookies.get('auth-token')?.value

    if (token && verifyToken(token)) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/profile/:path*', '/login', '/register'],
}
