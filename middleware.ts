import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Public paths that don't require authentication
  const publicPaths = ['/login', '/'];
  
  // Check if the current path is public
  const isPublicPath = publicPaths.includes(pathname);
  
  // Get authentication status from cookies (we'll set this on login)
  const isAuthenticated = request.cookies.get('isAuthenticated')?.value === 'true';
  
  // Redirect logic
  if (!isAuthenticated && !isPublicPath) {
    // Redirect to login if not authenticated and trying to access protected route
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  if (isAuthenticated && pathname === '/login') {
    // Redirect to dashboard if authenticated and trying to access login
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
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
};