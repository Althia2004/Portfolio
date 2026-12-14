import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return <main className="container standalone">
    <p className="eyebrow">404</p><h1>Page not found.</h1>
    <Link className="button primary" href="/"><ArrowLeft size={17} /> Back to portfolio</Link>
  </main>;
}

