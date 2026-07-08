import { NextResponse, type NextRequest } from 'next/server';
import { parseActiveSessionCookie } from '@/lib/auth-cookie';

const PROTECTED_PATHS = ['/dashboard', '/upload', '/kyc-result', '/chat'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path));

  if (!isProtected) {
    return NextResponse.next();
  }

  const session = parseActiveSessionCookie(request.headers.get('cookie'));
  if (session) {
    return NextResponse.next();
  }

  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/dashboard/:path*', '/upload/:path*', '/kyc-result/:path*', '/chat/:path*'],
};
