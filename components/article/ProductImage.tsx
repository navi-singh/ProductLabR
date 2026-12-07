'use client';

import { OptimizedImage } from '@/components/OptimizedImage';

interface ProductImageProps {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <OptimizedImage
        src={src}
        alt={alt}
        fill
        wrapperClassName="aspect-[4/3] max-h-[340px] w-full bg-white"
        className="object-contain p-5"
        sizes="(max-width: 1024px) 100vw, 42vw"
        priority
      />
    </div>
  );
}
