import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Add offending IPs here (easy to move to DB/Redis later)
const BLOCKED_IPS: string[] = [];

function getClientIp(request: NextRequest): string | null {
  // Read first IP from x-forwarded-for and trim whitespace
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (!forwardedFor) return null;
  const firstIp = forwardedFor.split(',')[0]?.trim();
  return firstIp || null;
}

export function middleware(request: NextRequest) {
  // Reject requests from blocked IPs with 403
  const clientIp = getClientIp(request);
  if (clientIp && BLOCKED_IPS.includes(clientIp)) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  const { pathname } = request.nextUrl;
  const adminToken = request.cookies.get('adminToken')?.value;
  const token = request.cookies.get('token')?.value;

  // Explicitly allow the admin auth page
  if (pathname.startsWith('/admin/auth')) {
    return NextResponse.next();
  }

  // Protect all other /admin routes
  if (pathname.startsWith('/admin')) {
    if (!adminToken && !token) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/auth';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
