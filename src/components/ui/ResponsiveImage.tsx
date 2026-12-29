import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ResponsiveImageProps {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  name,
  alt,
  sizes = '(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw',
  className,
  imgClassName,
  priority = false,
}: ResponsiveImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);
  const src = `/images/${name}-1280.webp`;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [name]);

  return (
    <img
      ref={imgRef}
      src={src}
      srcSet={`/images/${name}-640.webp 640w, ${src} 1280w`}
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
