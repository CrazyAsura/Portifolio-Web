import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { 'pt-BR': `${siteUrl}/pt`, en: `${siteUrl}/en`, 'x-default': `${siteUrl}/pt` };
  const lastModified = new Date();

  return [
    { url: `${siteUrl}/pt`, lastModified, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: `${siteUrl}/en`, lastModified, changeFrequency: 'monthly', priority: 0.9, alternates: { languages } },
  ];
}
