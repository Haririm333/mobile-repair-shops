'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { PhoneFallback } from './PhoneFallback';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { useWebGLSupport } from './webgl';
import type { ExplodedPartId } from './PhoneParts';

const ExplodedPhoneCanvas = dynamic(() => import('./ExplodedPhoneCanvas'), {
  ssr: false,
  loading: () => <PhoneFallback variant="exploded" />,
});

interface ExplodedPhoneClientProps {
  isExploded: boolean;
  scrollExplodeRef?: React.RefObject<number | null>;
  activePartId: ExplodedPartId | null;
  onSelectPart: (id: ExplodedPartId) => void;
  onCanvasReady?: () => void;
}

export function ExplodedPhoneClient({
  isExploded,
  scrollExplodeRef,
  activePartId,
  onSelectPart,
  onCanvasReady,
}: ExplodedPhoneClientProps) {
  const webglSupported = useWebGLSupport();

  // If WebGL is unavailable, notify readiness immediately so ScrollTrigger can measure fallback height
  useEffect(() => {
    if (webglSupported === false) {
      onCanvasReady?.();
    }
  }, [webglSupported, onCanvasReady]);

  if (webglSupported === null || webglSupported === false) {
    return (
      <PhoneFallback
        variant="exploded"
        activePartId={activePartId ?? undefined}
      />
    );
  }

  return (
    <CanvasErrorBoundary
      fallback={
        <PhoneFallback
          variant="exploded"
          activePartId={activePartId ?? undefined}
        />
      }
    >
      <ExplodedPhoneCanvas
        isExploded={isExploded}
        scrollExplodeRef={scrollExplodeRef}
        activePartId={activePartId}
        onSelectPart={onSelectPart}
        onCanvasReady={onCanvasReady}
      />
    </CanvasErrorBoundary>
  );
}
