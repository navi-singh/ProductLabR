import type { Metadata } from 'next';
import {
  buildMatchupMetadata,
  buildMatchupStaticParams,
  renderMatchupPage,
} from '@/lib/head-to-head-route';

const CATEGORY = 'action-cameras';

export const dynamicParams = false;

export function generateStaticParams() {
  return buildMatchupStaticParams(CATEGORY);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ matchup: string }>;
}): Promise<Metadata> {
  const { matchup } = await params;
  return buildMatchupMetadata(CATEGORY, matchup);
}

export default async function ActionCamerasMatchupPage({
  params,
}: {
  params: Promise<{ matchup: string }>;
}) {
  const { matchup } = await params;
  return renderMatchupPage(CATEGORY, matchup);
}
