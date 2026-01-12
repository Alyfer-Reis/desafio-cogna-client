import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export async function proxy(request: NextRequest) {

    const token = request.cookies.get('access_token');
    const hasToken = !!token;

    const { pathname } = request.nextUrl;

    const isAuthPage = pathname.startsWith('/auth') || 
                        pathname.startsWith('/login') || 
                        pathname.startsWith('/register');

    if (!hasToken && !isAuthPage) {
        return NextResponse.redirect(new URL('/login', request.url));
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