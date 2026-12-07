'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dog, Search, X } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { CategoryDropdown } from './CategoryDropdown';
import { NAV_CATEGORIES } from '@/lib/nav-categories';

interface SearchPost {
  title: string;
  slug: string;
  category?: string;
}

interface HeaderProps {
  posts?: SearchPost[];
}

export function Header({ posts = [] }: HeaderProps) {
  const pathname = usePathname();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <header
      data-astryx-theme="neutral"
      style={{ colorScheme: 'light' }}
      className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-900 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-5 xl:gap-6">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Verdict Hound home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-white transition-transform group-hover:-translate-y-0.5">
              <Dog className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="whitespace-nowrap font-display text-base font-bold tracking-[0.06em] text-neutral-900 sm:text-[17px]">
                VERDICT HOUND
              </span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                Independent Reviews
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
            {NAV_CATEGORIES.slice(0, 4).map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hidden whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors xl:block ${
                    active
                      ? 'bg-neutral-100 font-semibold text-neutral-900'
                      : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <CategoryDropdown categories={NAV_CATEGORIES} />
            <Link
              href="/compare"
              className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                pathname.startsWith('/compare')
                  ? 'bg-neutral-100 font-semibold text-neutral-900'
                  : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              Compare
            </Link>
            <Link
              href="/reviews"
              className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                pathname.startsWith('/reviews')
                  ? 'bg-neutral-100 font-semibold text-neutral-900'
                  : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              All Reviews
            </Link>
          </nav>
        </div>

        <div className="hidden w-[210px] shrink-0 md:block xl:w-[240px]">
          <SearchBar posts={posts} variant="header" />
        </div>

        <button
          type="button"
          onClick={() => setIsMobileSearchOpen((open) => !open)}
          aria-expanded={isMobileSearchOpen}
          aria-controls="mobile-search-panel"
          aria-label={isMobileSearchOpen ? 'Close search' : 'Search reviews'}
          className="rounded-md p-2 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 md:hidden"
        >
          {isMobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
        </button>
      </div>

      {isMobileSearchOpen && (
        <div
          id="mobile-search-panel"
          className="border-t border-neutral-200 bg-white pt-3 md:hidden"
        >
          <SearchBar posts={posts} variant="mobile" />
        </div>
      )}
    </header>
  );
}
