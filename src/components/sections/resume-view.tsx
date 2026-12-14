'use client';

import { useState } from 'react';

export function ResumeView({ src }: { src: string }) {
  const [ready, setReady] = useState(false);
  return <div className="pdf-view panel">
    {!ready && <p role="status">Loading PDF preview…</p>}
    <iframe src={src} onLoad={() => setReady(true)} title="Althia Grace P. Gimarino résumé" loading="lazy" />
  </div>;
}

