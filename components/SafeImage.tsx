'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { Car } from 'lucide-react';

interface SafeImageProps {
  src: StaticImageData | string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  quality?: number;
  sizes?: string;
  className?: string;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  fill = false,
  priority = false,
  loading,
  quality = 82,
  sizes,
  className = 'object-cover',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#101820] via-[#15202B] to-[#111111] p-6 text-center text-[#D6B77A]"
      >
        <Car className="h-8 w-8 opacity-80" strokeWidth={1.5} />
        {fallbackLabel ? (
          <span className="font-display text-sm tracking-wider uppercase text-white/80">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  const isStaticImport = typeof src !== 'string';

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      loading={priority ? undefined : loading ?? 'lazy'}
      quality={quality}
      placeholder={isStaticImport ? 'blur' : 'empty'}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
