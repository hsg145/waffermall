import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMallStore } from '../../hooks/useMallStore';
import { buildRouteSeo } from '../../lib/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let script = document.head.querySelector(`script#${id}`) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const SeoHead: React.FC = () => {
  const location = useLocation();
  const { state } = useMallStore();

  useEffect(() => {
    const basePath = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
    const origin = `${window.location.origin}${basePath}`;
    const seo = buildRouteSeo(location.pathname, origin, state);

    document.title = seo.title;
    upsertCanonical(seo.canonicalUrl);
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);

    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('property', 'og:image:secure_url', seo.ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    upsertJsonLd('route-structured-data', seo.jsonLd);
  }, [location.pathname, state]);

  return null;
};
