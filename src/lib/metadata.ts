import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';

export function createPageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', locale: 'en_BW', siteName: siteConfig.name,
      title: fullTitle, description, url: path,
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/og.jpg'] },
  };
}
