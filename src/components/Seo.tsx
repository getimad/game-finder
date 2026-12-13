import { useEffect } from 'react';

export const SITE_NAME = 'Game Finder';
export const SITE_URL = 'https://game-finder.iez.me';
export const PORTFOLIO_URL = 'https://iez.me';

interface Props {
  title: string;
  description: string;
  canonicalPath: string;
  image?: string | null;
  type?: 'website' | 'article';
  noIndex?: boolean;
  structuredData: Record<string, unknown>;
}

const absoluteUrl = (value: string) =>
  new URL(value, SITE_URL).toString();

const setMeta = (
  attribute: 'name' | 'property',
  key: string,
  content: string
) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
};

export default function Seo({
  title,
  description,
  canonicalPath,
  image,
  type = 'website',
  noIndex = false,
  structuredData
}: Props) {
  useEffect(() => {
    const canonicalUrl = absoluteUrl(canonicalPath);
    const imageUrl = absoluteUrl(image || '/icon.svg');

    document.documentElement.lang = 'en';
    document.title = title;

    setMeta('name', 'description', description);
    setMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow, noarchive'
        : 'index, follow, max-image-preview:large, max-snippet:-1'
    );
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', `${title} preview`);
    setMeta(
      'name',
      'twitter:card',
      image ? 'summary_large_image' : 'summary'
    );
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    let author = document.head.querySelector<HTMLLinkElement>(
      'link[rel="author"]'
    );

    if (!author) {
      author = document.createElement('link');
      author.rel = 'author';
      document.head.appendChild(author);
    }

    author.href = PORTFOLIO_URL;

    let data = document.head.querySelector<HTMLScriptElement>(
      '#structured-data'
    );

    if (!data) {
      data = document.createElement('script');
      data.id = 'structured-data';
      data.type = 'application/ld+json';
      document.head.appendChild(data);
    }

    data.textContent = JSON.stringify(structuredData);
  }, [
    canonicalPath,
    description,
    image,
    noIndex,
    structuredData,
    title,
    type
  ]);

  return null;
}
