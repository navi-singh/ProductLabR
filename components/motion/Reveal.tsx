'use client';

import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useInView } from './use-in-view';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Entrance style; all variants are disabled for reduced motion. */
  variant?: 'rise' | 'fade' | 'scale';
  style?: CSSProperties;
}

export function Reveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  variant = 'rise',
  style,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-revealed={inView ? 'true' : undefined}
      className={cn(className)}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}
