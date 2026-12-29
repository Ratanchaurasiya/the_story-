import { useEffect } from 'react';
import { getRouteMeta } from '../config/routes.config';
import { SITE_CONFIG } from '../config/site.config';

function setMetaContent(selector, content) {
  if (typeof document === 'undefined' || !content) return;
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

/**
 * Synchronizes document title, meta description, Open Graph, Twitter tags, and canonical link per route.
 */
export function useDocumentMeta(pathname, overrides = {}) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = getRouteMeta(pathname);
    const title = overrides.title || meta.title;
    const description = overrides.description || meta.description;

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

    if (SITE_CONFIG.siteUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      const cleanPath = meta.path === '/' ? '/' : meta.path;
      const fullUrl = `${SITE_CONFIG.siteUrl}${cleanPath}`;
      canonical.setAttribute('href', fullUrl);
      setMetaContent('meta[property="og:url"]', fullUrl);
    }
  }, [pathname, overrides.title, overrides.description]);
}
