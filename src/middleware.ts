import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Public paths that don't require authentication
    const publicPaths = ['/', '/login', '/register', '/forgot-password'];
    const isPublicPath = publicPaths.some((p) => path.startsWith(p));

    if (!token && !isPublicPath) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    // Role-based access control
    if (token) {
      const role = token.role as string;

      // Admin routes
      if (path.startsWith('/dashboard/admin') && role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }

      // Doctor routes
      if (path.startsWith('/dashboard/doctors') && role !== 'doctor' && role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }

      // Patient routes
      if (path.startsWith('/dashboard/patients') && role !== 'patient' && role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }

      // Redirect authenticated users away from auth pages
      if (isPublicPath && path !== '/') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => true, // We handle authorization in the middleware function
    },
  }
);

export const config = {
  matcher: [
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
