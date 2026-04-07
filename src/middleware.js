// src/middleware.js  ← goes in ROOT of project, not inside src/app
import { NextResponse } from 'next/server';

// routes that require login
const protectedRoutes = [
  '/products',
  '/cart',
  '/orders',
  '/profile',
  '/settings',
  '/admin',
];

// routes only for guests (not logged in)
const authRoutes = [
  '/login',
  '/register',
  '/forgot-password',
];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value ||
    request.headers.get('authorization')?.replace('Bearer ', '');

  // check if route needs protection
  const isProtected = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );
  const isAuthRoute = authRoutes.some(route =>
    pathname.startsWith(route)
  );

  // not logged in + trying to access protected page → go to login
  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // already logged in + trying to access login/register → go to products
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/products', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};