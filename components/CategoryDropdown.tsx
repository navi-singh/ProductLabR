'use client';

import { DropdownMenu } from '@astryxdesign/core/DropdownMenu';
import { ChevronDown } from 'lucide-react';
import { withBasePath } from '@/lib/basePath';

interface CategoryItem {
  name: string;
  href: string;
  count?: number;
}

interface CategoryDropdownProps {
  categories: CategoryItem[];
}

export function CategoryDropdown({ categories }: CategoryDropdownProps) {
  return (
    <DropdownMenu
      menuWidth={224}
      items={categories.map((category) => ({
        id: category.href,
        label: category.name,
        href: withBasePath(category.href),
      }))}
      renderTrigger={(props) => (
        <button
          {...props}
          type="button"
          className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          All Categories
          <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    />
  );
}
