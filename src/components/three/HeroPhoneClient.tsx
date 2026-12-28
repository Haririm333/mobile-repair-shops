'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { PhoneFallback } from './PhoneFallback';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { useWebGLSupport } from './webgl';

const HeroPhoneCanvas = dynamic(() => import('./HeroPhoneCanvas'), {
  ssr: false,
  loading: () => <PhoneFallback variant="hero" />,
});

export function HeroPhoneClient() {
  const webglSupported = useWebGLSupport();

  if (webglSupported === null || webglSupported === false) {
    return <PhoneFallback variant="hero" />;
  }

  return (
    <CanvasErrorBoundary fallback={<PhoneFallback variant="hero" />}>
      <HeroPhoneCanvas />
    </CanvasErrorBoundary>
  );
}
