import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from '@/components/layout/shell';
import { profile } from '@/data/config';
import { siteUrl } from '@/lib/site';
import 'lenis/dist/lenis.css';
import './globals.css';

export const metadata: Metadata = {
  title: { default: profile.metaTitle, template: '%s | ' + profile.name },
  description: profile.description,
  authors: [{ name: profile.fullName }],
  metadataBase: new URL(siteUrl ?? 'http://localhost:3000'),
  alternates: siteUrl ? { canonical: '/' } : undefined,
  openGraph: {
    type: 'website', title: profile.metaTitle, description: profile.description,
    siteName: profile.brand, url: siteUrl, locale: 'en_PH',
  },
  twitter: { card: 'summary_large_image', title: profile.metaTitle, description: profile.description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <body><Providers>{children}</Providers></body>
  </html>;
}

