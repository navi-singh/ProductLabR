import { buildRssFeed } from '@/lib/agent-content';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildRssFeed(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
