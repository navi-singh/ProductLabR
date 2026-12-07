'use client';

import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Search } from 'lucide-react';

interface SearchResult {
  title: string;
  slug: string;
  category?: string;
}

interface SearchBarProps {
  posts: SearchResult[];
  variant?: 'header' | 'mobile';
}

export function SearchBar({ posts, variant = 'header' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsId = useId();
  const results =
    query.trim().length >= 2
      ? posts
          .filter(
            (post) =>
              post.title.toLowerCase().includes(query.trim().toLowerCase()) ||
              (post.category ?? '').toLowerCase().includes(query.trim().toLowerCase()),
          )
          .slice(0, 5)
      : [];
  const showResults = isOpen && query.trim().length >= 2;
  const isHeader = variant === 'header';

  return (
    <div
      ref={containerRef}
      className={`relative ${isHeader ? 'vh-header-search' : 'px-4 pb-3'}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && showResults) {
          event.preventDefault();
          inputRef.current?.focus();
          setIsOpen(false);
        }
      }}
    >
      <TextInput
        ref={inputRef}
        type="search"
        label="Search reviews"
        isLabelHidden
        placeholder="Search reviews..."
        value={query}
        onChange={(value) => {
          setQuery(value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && showResults && results.length > 0) {
            event.preventDefault();
            containerRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
          }
        }}
        aria-controls={showResults ? resultsId : undefined}
        autoComplete="off"
        hasClear
        width="100%"
        startIcon={<Search className="h-4 w-4" aria-hidden="true" />}
        controlClassName={
          isHeader
            ? 'border-neutral-200 bg-neutral-50 text-neutral-900 focus-within:border-neutral-300 focus-within:bg-white'
            : 'border-neutral-200 bg-neutral-50 text-neutral-900'
        }
      />
      {showResults && (
        <div
          id={resultsId}
          className={`z-50 rounded-lg border border-neutral-200 bg-white shadow-lg ${
            isHeader ? 'absolute right-0 top-full mt-2 w-72' : 'mt-1'
          }`}
        >
          {results.length > 0 ? (
            <ul aria-label="Review search results">
              {results.map((result) => (
                <li key={result.slug}>
                  <Link
                    href={`/articles/${result.slug}`}
                    onClick={() => {
                      setIsOpen(false);
                      setQuery('');
                    }}
                    className="block px-4 py-2.5 hover:bg-primary-lightest focus-visible:bg-primary-lightest focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span className="block text-sm font-medium text-neutral-900">{result.title}</span>
                    {result.category && (
                      <span className="block text-xs text-primary">{result.category}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="px-4 py-3 text-sm text-neutral-500">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      )}
    </div>
  );
}
