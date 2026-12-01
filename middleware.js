import { NextResponse } from "next/server";

// General rule: any uppercase path 301s to its lowercase equivalent (e.g. the
// old /services/3D-modeling, /services/2D-arts), so any future mixed-case
// route/typo/old-link is covered, not just the specific service-page paths.
// Next.js route matching is itself case-sensitive in production, so without
// this an uppercase path simply 404s once the lowercase page file is the
// only one on disk.
export function middleware(request) {
  const { pathname, search } = request.nextUrl;

  if (pathname !== pathname.toLowerCase()) {
    const lowerUrl = request.nextUrl.clone();
    lowerUrl.pathname = pathname.toLowerCase();
    return NextResponse.redirect(lowerUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip Next.js internals, API routes and anything that looks like a static
  // file (has a dot in the last path segment), case there is irrelevant/can
  // break asset hashes.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
