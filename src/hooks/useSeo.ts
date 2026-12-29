import { useEffect } from 'react';

const BRAND = 'Sāra Coffee Roasters';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el!.setAttribute(key, value));
}

interface SeoOptions {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  noSuffix?: boolean;
}

export function useSeo({ title, description, image, type = 'website', noSuffix = false }: SeoOptions) {
  useEffect(() => {
    const fullTitle = noSuffix ? title : `${title} — ${BRAND}`;
    const absoluteImage = image
      ? new URL(image, window.location.origin).toString()
      : `${window.location.origin}/images/community-cheers-1280.webp`;
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type === 'product' ? 'website' : type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: window.location.href });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImage });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${window.location.pathname}`;
  }, [title, description, image, type, noSuffix]);
}
