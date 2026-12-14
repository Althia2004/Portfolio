import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { ResumeView } from '@/components/sections/resume-view';
import { profile } from '@/data/config';
import { hasAsset } from '@/lib/assets';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = { title: 'Résumé', alternates: siteUrl ? { canonical: '/resume' } : undefined };

export default function ResumePage() {
  const present = hasAsset(profile.resume);
  return <main className="container standalone">
    <Link className="text-link" href="/#resume"><ArrowLeft size={17} /> Back to portfolio</Link>
    <h1>Résumé</h1><p>{profile.fullName} · {profile.title}</p>
    {present ? <><div className="actions">
      <a className="button primary" href={profile.resume} download>Download PDF <Download size={17} /></a>
      <a className="button secondary" href={profile.resume} target="_blank" rel="noreferrer">Open in new tab <ArrowUpRight size={17} /></a>
    </div><ResumeView src={profile.resume} /></> : <div className="panel resume-missing">
      <p>The updated two-page résumé PDF is pending.</p>
      <a className="text-link" href={'mailto:' + profile.email}>Request a copy <ArrowUpRight size={17} /></a>
    </div>}
  </main>;
}

