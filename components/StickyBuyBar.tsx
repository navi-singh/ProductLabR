'use client';

import { useState, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/components/motion';
import { X, ExternalLink } from 'lucide-react';
import { isSafeUrl } from '@/lib/utils';
import { affiliateRel, withAffiliateTag } from '@/lib/affiliate';

interface StickyBuyBarProps {
  productName: string;
  price?: string;
  primaryRetailerName: string;
  primaryRetailerUrl: string;
}

export function StickyBuyBar({
  productName,
  price,
  primaryRetailerName,
  primaryRetailerUrl,
}: StickyBuyBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isGlowing, setIsGlowing] = useState(false);
  const hasPulsed = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!isDismissed) {
        setIsVisible(window.scrollY > 400);
      }
    };

    // Reconcile against the current position on mount. Listening only for future
    // scroll events misses the case where the page is already scrolled by the
    // time this hydrates — a restored position, an in-page anchor, or simply a
    // fast scroll on a long article — leaving the bar permanently hidden.
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  // One soft glow on the CTA the first time the bar slides in (once per page view).
  useEffect(() => {
    if (!isVisible || hasPulsed.current || prefersReducedMotion()) return;
    hasPulsed.current = true;
    const on = window.setTimeout(() => setIsGlowing(true), 450);
    const off = window.setTimeout(() => setIsGlowing(false), 1050);
    return () => {
      window.clearTimeout(on);
      window.clearTimeout(off);
      setIsGlowing(false);
    };
  }, [isVisible]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <div
      className={`fixed bottom-16 left-0 right-0 z-40 transition-[transform,opacity] duration-500 ease-out lg:bottom-0 lg:z-50 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-[calc(100%+4rem)] opacity-0 md:translate-y-full'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="bg-neutral-900 px-4 py-3 shadow-2xl sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          {/* Logo pill — hidden on mobile */}
          <span className="hidden shrink-0 rounded bg-white/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-widest text-white/60 sm:block">
            Verdict Hound
          </span>

          {/* Product name + price */}
          <div className="hidden min-w-0 flex-1 items-center gap-2 sm:flex">
            <span className="truncate text-sm font-medium text-white">{productName}</span>
            {price && (
              <>
                <span className="text-white/30">—</span>
                <span className="shrink-0 text-sm font-bold text-white">{price}</span>
              </>
            )}
          </div>

          {/* Mobile: price only */}
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:hidden">
            {price && <span className="text-sm font-bold text-white">{price}</span>}
          </div>

          {/* Buy button */}
          <a
            href={isSafeUrl(primaryRetailerUrl) ? withAffiliateTag(primaryRetailerUrl) : '#'}
            target="_blank"
            rel={affiliateRel()}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-[13px] font-semibold text-white transition-[background-color,box-shadow,transform] duration-500 ease-out hover:bg-accent/90 ${
              isGlowing ? 'scale-[1.04] shadow-[0_0_0_6px_hsl(var(--accent)/0.35)]' : ''
            } focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-neutral-900`}
            aria-label={`Buy ${productName} at ${primaryRetailerName}`}
          >
            <span className="hidden sm:inline">Buy at {primaryRetailerName}</span>
            <span className="sm:hidden">{primaryRetailerName}</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          {/* Dismiss button */}
          <button
            onClick={handleDismiss}
            className="shrink-0 rounded p-1 text-white/50 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
            aria-label="Dismiss buy bar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
