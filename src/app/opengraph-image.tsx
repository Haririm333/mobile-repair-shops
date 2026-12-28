import { ImageResponse } from 'next/og';

export const alt = 'Mobile Repair Shops — Concept Demo';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F8FAFC',
          color: '#0F172A',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: '22px',
            fontWeight: 700,
            color: '#1D4ED8',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>Concept Demo</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, lineHeight: 1.08 }}>
            Mobile Repair Shops
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#475569',
              maxWidth: '920px',
              lineHeight: 1.35,
            }}
          >
            Interactive 3D teardown, sample repair cost estimator, and booking
            workflow demonstration.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E2E8F0',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#475569',
          }}
        >
          <span>Screen &bull; Battery &bull; Board &bull; Camera</span>
          <span style={{ color: '#1D4ED8', fontWeight: 600 }}>
            Non-indexed Demo
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
