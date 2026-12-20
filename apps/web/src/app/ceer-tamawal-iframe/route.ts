import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

// The demo page is a static file: build it once and serve it from the CDN (compressed, cached).
export const dynamic = 'force-static';

export async function GET() {
  const html = readFileSync(join(process.cwd(), 'src/app/ceer-tamawal-iframe/index.html'), 'utf-8');
  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
