'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { StudioLighting } from './StudioLighting';
import { PhoneModel, type ExplodedPartId } from './PhoneParts';
import { usePrefersReducedMotion } from './webgl';

interface ExplodedPhoneCanvasProps {
  isExploded: boolean;
  scrollExplodeRef?: React.RefObject<number | null>;
  activePartId: ExplodedPartId | null;
  onSelectPart: (id: ExplodedPartId) => void;
  onCanvasReady?: () => void;
}

export default function ExplodedPhoneCanvas({
  isExploded,
  scrollExplodeRef,
  activePartId,
  onSelectPart,
  onCanvasReady,
}: ExplodedPhoneCanvasProps) {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-xs sm:h-[360px] lg:h-full lg:min-h-0"
      role="img"
      aria-label={`Interactive 3D smartphone in ${isExploded ? 'exploded' : 'assembled'} view${activePartId ? `, highlighting ${activePartId}` : ''}`}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion || !isInView ? 'demand' : 'always'}
        camera={{ position: [0, 0, 8.8], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        style={{ touchAction: 'pan-y' }}
      >
        <Suspense fallback={null}>
          <StudioLighting />
          <PhoneModel
            mode="exploded"
            targetExplode={isExploded ? 1 : 0}
            scrollExplodeRef={scrollExplodeRef}
            activePartId={activePartId}
            reducedMotion={reducedMotion}
            onSelectPart={onSelectPart}
            onReady={onCanvasReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
