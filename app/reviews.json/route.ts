import { getAgentReviews } from '@/lib/agent-content';
import { SITE_NAME } from '@/lib/structured-data';
import { canonicalUrl } from '@/lib/site-url';

export const dynamic = 'force-static';

export function GET() {
  const reviews = getAgentReviews();
  return Response.json({
    publisher: SITE_NAME,
    methodology: canonicalUrl('/methodology'),
    ratingScale: { best: 5, worst: 1 },
    count: reviews.length,
    reviews,
  });
}
