'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Camera,
  Cpu,
  Droplets,
  PlugZap,
  Smartphone,
} from 'lucide-react';
import type { RepairServiceItem } from '@/data/site-config';
import { usePrefersReducedMotion } from '@/components/three/webgl';

const iconMap = {
  smartphone: Smartphone,
  'battery-charging': BatteryCharging,
  'plug-zap': PlugZap,
  camera: Camera,
  droplets: Droplets,
  cpu: Cpu,
} as const;

export function ServiceCard({ service }: { service: RepairServiceItem }) {
  const Icon = iconMap[service.iconName];
  const reducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [spotlightActive, setSpotlightActive] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reducedMotion) return;

    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
      setSpotlightActive(true);
    };

    const handleLeave = () => {
      setSpotlightActive(false);
    };

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  return (
    <article
      ref={cardRef}
      data-spotlight-card
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-md"
    >
      {/* Contained desktop-only cursor spotlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
          spotlightActive && !reducedMotion ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(240px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(29, 78, 216, 0.055), transparent 70%)',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-text transition-colors duration-200 group-hover:border-accent/30 group-hover:text-accent">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-text-secondary">
            Sample Price
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-text">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex items-baseline justify-between border-t border-border/80 pt-4">
        <span className="text-xs font-medium text-text-secondary">
          Starting from
        </span>
        <span className="font-heading text-xl font-bold text-text">
          {service.samplePrice}
        </span>
      </div>
    </article>
  );
}
