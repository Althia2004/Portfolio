import { ImageResponse } from 'next/og';
import { profile } from '@/data/config';

export const alt = profile.name + ' · ' + profile.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      background: 'linear-gradient(125deg, #080b12 48%, #103447)', padding: '80px', color: '#fff' }}>
      <div style={{ display: 'flex', fontSize: 26, color: '#62e6f8', marginBottom: 48 }}>{profile.brand}</div>
      <div style={{ display: 'flex', fontSize: 81, fontWeight: 700, letterSpacing: '-4px' }}>{profile.name}</div>
      <div style={{ display: 'flex', fontSize: 38, marginTop: 12, color: '#a3afbf' }}>{profile.title}</div>
      <div style={{ display: 'flex', fontSize: 23, marginTop: 48, color: '#62e6f8' }}>Full-stack development · AI and machine learning</div>
    </div>,
    size,
  );
}

