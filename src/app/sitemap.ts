import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || process.env.VERCEL_ENV === 'preview') return [];
  return [{ url: siteUrl }, { url: siteUrl + '/resume' }];
}

