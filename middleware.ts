import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, method } = request.nextUrl;
  const token = request.cookies.get('admin_token')?.value;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const isAuthenticated = token === adminPassword;

  // Protect /admin pages
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Protect POST /api/offers
  if (pathname === '/api/offers' && request.method === 'POST') {
    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  // Protect PUT/DELETE /api/offers/[id]
  if (pathname.startsWith('/api/offers/') && (request.method === 'PUT' || request.method === 'DELETE')) {
    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  // Protect GET /api/analytics/summary
  if (pathname === '/api/analytics/summary' && request.method === 'GET') {
    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/offers/:path*', '/api/offers', '/api/analytics/summary'],
};
