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
          className="flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          All Categories
          <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    />
  );
}
