import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import styles from './skeleton.module.css';

export function Skeleton({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 bg-gradient-to-br from-primary-lightest to-primary-light/30',
        styles.shimmer,
        className,
      )}
      style={style}
    />
  );
}
