import { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site-url';

export const dynamic = 'force-static';

const DISALLOW = ['/api/', '/admin/'];

// AI search and assistant crawlers are named explicitly so the policy survives a
// future tightening of the wildcard rule; being fetchable is a precondition for
// being cited in ChatGPT, Perplexity, Claude, Copilot and Gemini answers.
const AI_SEARCH_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'MistralAI-User',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_SEARCH_AGENTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
