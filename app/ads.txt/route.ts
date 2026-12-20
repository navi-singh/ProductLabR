import { ADSENSE_CONFIG, isAdSenseConfigured } from '@/lib/adsense-config';

export const dynamic = 'force-static';

export function GET() {
  const publisher = ADSENSE_CONFIG.publisherId.replace(/^ca-/, '');
  const body = isAdSenseConfigured()
    ? `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`
    : '';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
