'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

interface TocItem {
  id: string;
  text: string;
}

interface TableOfContentsProps {
  contentHtml: string;
}

interface MarkerPosition {
  top: number;
  height: number;
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
};

// Runs during SSR too, so entities are decoded without the DOM.
export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (code[0] === '#') {
      const point =
        code[1] === 'x' || code[1] === 'X'
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
      return Number.isFinite(point) && point <= 0x10ffff ? String.fromCodePoint(point) : entity;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? entity;
  });
}

function parseHeadings(contentHtml: string): TocItem[] {
  const headings: TocItem[] = [];
  const regex = /<h2[^>]*id="([^"]*)"[^>]*>(.*?)<\/h2>/gi;
  let match;
  while ((match = regex.exec(contentHtml)) !== null) {
    headings.push({ id: match[1], text: decodeEntities(match[2].replace(/<[^>]*>/g, '')) });
  }
  return headings;
}

export function TableOfContents({ contentHtml }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('');
  const [marker, setMarker] = useState<MarkerPosition | null>(null);
  const [markerAnimated, setMarkerAnimated] = useState(false);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const headings = useMemo(() => parseHeadings(contentHtml), [contentHtml]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-80px 0px -60% 0px' },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  useLayoutEffect(() => {
    const measure = () => {
      const link = linkRefs.current.get(activeId);
      setMarker(link ? { top: link.offsetTop, height: link.offsetHeight } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeId]);

  // Enable the slide only after the first placement so the marker doesn't sweep in from the top.
  useEffect(() => {
    if (marker && !markerAnimated) {
      const frame = requestAnimationFrame(() => setMarkerAnimated(true));
      return () => cancelAnimationFrame(frame);
    }
  }, [marker, markerAnimated]);

  if (headings.length === 0) return null;

  return (
    <nav className="rounded-lg border border-neutral-200 bg-white p-4">
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-primary">
        In This Review
      </h3>
      <div className="relative">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 w-0.5 rounded-full bg-primary ${
            markerAnimated
              ? 'transition-[transform,height,opacity] duration-300 ease-out'
              : 'transition-opacity duration-300'
          }`}
          style={{
            height: marker?.height ?? 0,
            transform: `translateY(${marker?.top ?? 0}px)`,
            opacity: marker ? 1 : 0,
          }}
        />
        <ul className="space-y-1">
          {headings.map((h) => (
            <li key={h.id}>
              <a
                ref={(node) => {
                  if (node) linkRefs.current.set(h.id, node);
                  else linkRefs.current.delete(h.id);
                }}
                href={`#${h.id}`}
                aria-current={activeId === h.id ? 'location' : undefined}
                className={`block py-1 pl-3 text-xs transition-colors ${
                  activeId === h.id
                    ? 'font-medium text-neutral-900'
                    : 'text-neutral-500 hover:text-primary'
                }`}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
