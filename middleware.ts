import { NextResponse, type NextRequest } from 'next/server';

// Portal auth is enforced in app/portal/layout.tsx.
// Keep middleware free of optional packages so the marketing site can run locally.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
