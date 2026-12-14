import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: 'website' | 'profile' | 'article';
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const SITE_NAME = 'Tomori Olakunle — Product Thinker & Developer';
const BASE_DOMAIN = 'https://tomori-olakunle.vercel.app';
const DEFAULT_OG_IMAGE = `${BASE_DOMAIN}/og.png`;
const OG_IMAGE_ALT = 'Tomori Olakunle — I turn messy problems into useful systems. Product thinker and developer in Lagos, Nigeria.';

export function SEOHead({ title, description, path, ogImage = DEFAULT_OG_IMAGE, type = 'website', schema }: SEOHeadProps) {
  useEffect(() => {
    document.title = title;
    const setMeta = (keyName: string, key: 'name' | 'property', content: string) => {
      let tag = document.querySelector(`meta[${key}="${keyName}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(key, keyName); document.head.appendChild(tag); }
      tag.setAttribute('content', content);
    };
    const canonicalHref = `${BASE_DOMAIN}${path === '/' ? '' : path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
    canonical.setAttribute('href', canonicalHref);
    setMeta('description', 'name', description);
    setMeta('robots', 'name', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('og:title', 'property', title);
    setMeta('og:description', 'property', description);
    setMeta('og:url', 'property', canonicalHref);
    setMeta('og:type', 'property', type);
    setMeta('og:site_name', 'property', SITE_NAME);
    setMeta('og:image', 'property', ogImage);
    setMeta('og:image:width', 'property', '1200');
    setMeta('og:image:height', 'property', '630');
    setMeta('og:image:alt', 'property', OG_IMAGE_ALT);
    setMeta('twitter:card', 'name', 'summary_large_image');
    setMeta('twitter:site', 'name', '@tomori_olakunle');
    setMeta('twitter:creator', 'name', '@tomori_olakunle');
    setMeta('twitter:title', 'name', title);
    setMeta('twitter:description', 'name', description);
    setMeta('twitter:image', 'name', ogImage);
    setMeta('twitter:image:alt', 'name', OG_IMAGE_ALT);
    const scriptId = 'dynamic-route-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptTag) { scriptTag = document.createElement('script'); scriptTag.id = scriptId; scriptTag.type = 'application/ld+json'; document.head.appendChild(scriptTag); }
      const structuredData = Array.isArray(schema) ? { '@context': 'https://schema.org', '@graph': schema } : { '@context': 'https://schema.org', ...schema };
      scriptTag.textContent = JSON.stringify(structuredData);
    } else if (scriptTag) scriptTag.remove();
  }, [title, description, path, ogImage, type, schema]);
  return null;
}
