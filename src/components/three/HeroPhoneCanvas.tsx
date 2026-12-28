'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { StudioLighting } from './StudioLighting';
import { PhoneModel } from './PhoneParts';
import { usePrefersReducedMotion } from './webgl';

export default function HeroPhoneCanvas() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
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

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      pointerTargetRef.current = { x: 0, y: 0 };
      return;
    }

    const canHoverFine = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    if (!canHoverFine) return;

    const handlePointerMove = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto h-[360px] w-full max-w-[360px] sm:h-[430px] sm:max-w-[420px]"
      aria-label="Interactive 3D smartphone preview"
      role="img"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion || !isInView ? 'demand' : 'always'}
        camera={{ position: [0, 0, 5.4], fov: 36 }}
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
            mode="hero"
            targetExplode={0}
            reducedMotion={reducedMotion}
            pointerTargetRef={pointerTargetRef}
          />
          <ContactShadows
            position={[0, -1.92, 0]}
            opacity={0.26}
            scale={5.2}
            blur={2.4}
            far={3.6}
            frames={1}
            color="#0F172A"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
