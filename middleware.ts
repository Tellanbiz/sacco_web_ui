import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const token = request.cookies.get('access_token')?.value
    const isAuthenticated = !!token
    const pathname = request.nextUrl.pathname

    // Debug logging
    console.log('Middleware - Pathname:', pathname)
    console.log('Middleware - Token exists:', !!token)
    console.log('Middleware - Is authenticated:', isAuthenticated)
    console.log('Middleware - All cookies:', request.cookies.getAll())

    // If user is authenticated and trying to access root, redirect to dashboard
    if (isAuthenticated && pathname === '/') {
        console.log('Redirecting authenticated user to /dashboard')
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    // If user is not authenticated and trying to access dashboard routes, redirect to root
    if (!isAuthenticated && pathname.startsWith('/dashboard')) {
        console.log('Redirecting unauthenticated user to /')
        return NextResponse.redirect(new URL('/', request.url))
    }

    console.log('No redirect needed, continuing...')
    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
}
