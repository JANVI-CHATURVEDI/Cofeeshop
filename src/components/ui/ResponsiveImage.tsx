import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ResponsiveImageProps {
  /** Base name in /public/images, without the -640/-1280 suffix. */
  name: string;
  alt: string;
  sizes?: string;
  widths?: number[];
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  name,
  alt,
  sizes = '(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw',
  widths = [640, 1280],
  className,
  imgClassName,
  priority = false,
}: ResponsiveImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);
  const largest = widths[widths.length - 1];
  const srcSet = widths.map((width) => `/images/${name}-${width}.webp ${width}w`).join(', ');

  // Cached images can finish before React attaches onLoad, leaving them at opacity 0.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [name]);

  return (
    <img
      ref={imgRef}
      src={`/images/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={cn(
        'h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out',
        loaded ? 'opacity-100' : 'opacity-0',
        imgClassName,
        className,
      )}
    />
  );
}
