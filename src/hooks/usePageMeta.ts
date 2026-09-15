import { useEffect } from 'react';
import { site } from '../data/site';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
}

const setMeta = (selector: string, attribute: 'name' | 'property', value: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, selector);
    document.head.appendChild(element);
  }

  element.content = value;
};

export function usePageMeta({ title, description, path, type = 'website' }: PageMetaOptions) {
  useEffect(() => {
    const canonicalUrl = new URL(path, `${site.url}/`).toString();
    const imageUrl = new URL(site.socialImage, `${site.url}/`).toString();
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    document.title = title;
    setMeta('description', 'name', description);
    setMeta('robots', 'name', 'noindex, nofollow, noarchive');
    setMeta('og:type', 'property', type);
    setMeta('og:title', 'property', title);
    setMeta('og:description', 'property', description);
    setMeta('og:image', 'property', imageUrl);
    setMeta('og:image:alt', 'property', title);
    setMeta('og:url', 'property', canonicalUrl);
    setMeta('twitter:card', 'name', 'summary_large_image');
    setMeta('twitter:title', 'name', title);
    setMeta('twitter:description', 'name', description);
    setMeta('twitter:image', 'name', imageUrl);

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [description, path, title, type]);
}
