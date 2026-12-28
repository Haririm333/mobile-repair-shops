'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Layers, Smartphone } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { siteConfig, type ExplodedComponentItem } from '@/data/site-config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ExplodedPhoneClient } from '@/components/three/ExplodedPhoneClient';
import type { ExplodedPartId } from '@/components/three/PhoneParts';
import { usePrefersReducedMotion } from '@/components/three/webgl';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

const COMPONENT_IDS = siteConfig.explodedComponents.map((c) => c.id);

function getActivePartForProgress(progress: number): ExplodedPartId | null {
  if (progress < 0.28 || progress >= 0.78) return null;
  const idx = Math.min(
    COMPONENT_IDS.length - 1,
    Math.max(0, Math.floor(((progress - 0.28) / 0.5) * COMPONENT_IDS.length))
  );
  return COMPONENT_IDS[idx];
}

function ModuleCardButton({
  part,
  isExpanded,
  reducedMotion,
  onSelect,
}: {
  part: ExplodedComponentItem;
  isExpanded: boolean;
  reducedMotion: boolean;
  onSelect: (id: ExplodedPartId) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(part.id)}
      aria-expanded={isExpanded}
      aria-pressed={isExpanded}
      className={`w-full rounded-2xl border text-left transition-[border-color,box-shadow,background-color] duration-200 cursor-pointer ${
        isExpanded
          ? 'border-accent bg-surface px-4 py-3 ring-1 ring-accent/20 shadow-sm'
          : 'border-border bg-surface px-4 py-2.5 hover:border-border-strong hover:shadow-xs'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-bold ${
              isExpanded
                ? 'bg-accent text-white'
                : 'border border-border bg-surface-elevated text-text-secondary'
            }`}
          >
            0{part.order}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3 className="font-heading text-sm font-semibold text-text sm:text-base">
                {part.name}
              </h3>
              <span className="text-xs font-medium text-text-secondary">
                &middot; {part.serviceTitle}
              </span>
            </div>
          </div>
        </div>

        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            isExpanded
              ? 'rotate-180 text-accent'
              : 'text-text-secondary'
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Expandable description: only the active card reveals its full description */}
      <div
        className={`grid ${
          reducedMotion
            ? ''
            : 'transition-[grid-template-rows,opacity] duration-200 ease-out'
        } ${
          isExpanded
            ? 'mt-2 grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!isExpanded}
      >
        <div className="overflow-hidden">
          <p className="border-t border-border/80 pt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
            {part.description}
          </p>
        </div>
      </div>
    </button>
  );
}

export function ExplodedPhone() {
  const reducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const scrollExplodeRef = useRef<number | null>(null);
  const desktopTriggerRef = useRef<ScrollTrigger | null>(null);
  const activePartRef = useRef<ExplodedPartId | null>(null);
  const isExplodedStateRef = useRef<boolean>(false);

  const [canvasReady, setCanvasReady] = useState(false);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [timelineExploded, setTimelineExploded] = useState(false);
  const [timelineActivePart, setTimelineActivePart] =
    useState<ExplodedPartId | null>(null);

  // Used only when desktop ScrollTrigger is inactive (< 1024px or reduced motion)
  const [staticExploded, setStaticExploded] = useState(false);
  const [staticActivePart, setStaticActivePart] =
    useState<ExplodedPartId | null>('screen');

  const handleCanvasReady = useCallback(() => {
    setCanvasReady(true);
  }, []);

  const isExploded = isDesktopPinned
    ? timelineExploded
    : reducedMotion
      ? staticExploded
      : staticExploded;

  const activePartId = isDesktopPinned ? timelineActivePart : staticActivePart;

  // Single ScrollTrigger & single timeline for desktop >= 1024px when motion is allowed
  useGSAP(
    () => {
      const pinEl = pinStageRef.current;
      if (!pinEl) return;

      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          setIsDesktopPinned(true);
          const proxy = { value: 0 };
          scrollExplodeRef.current = 0;

          const tl = gsap.timeline({
            onUpdate: () => {
              const p = tl.progress();
              scrollExplodeRef.current = proxy.value;

              const nextExploded = proxy.value >= 0.5;
              if (nextExploded !== isExplodedStateRef.current) {
                isExplodedStateRef.current = nextExploded;
                setTimelineExploded(nextExploded);
              }

              const nextPart = getActivePartForProgress(p);
              if (nextPart !== activePartRef.current) {
                activePartRef.current = nextPart;
                setTimelineActivePart(nextPart);
              }
            },
            scrollTrigger: {
              trigger: pinEl,
              start: 'top 88px',
              end: '+=2200',
              pin: true,
              scrub: 0.25,
              anticipatePin: 1,
              refreshPriority: 1,
              invalidateOnRefresh: true,
              onLeave: () => {
                scrollExplodeRef.current = 0;
                isExplodedStateRef.current = false;
                activePartRef.current = null;
                setTimelineExploded(false);
                setTimelineActivePart(null);
              },
              onLeaveBack: () => {
                scrollExplodeRef.current = 0;
                isExplodedStateRef.current = false;
                activePartRef.current = null;
                setTimelineExploded(false);
                setTimelineActivePart(null);
              },
            },
          });

          // A. Assembled (0.00 -> 0.06)
          tl.addLabel('assembled', 0);
          tl.set(proxy, { value: 0 }, 0);

          // B. Explode (0.06 -> 0.28)
          tl.to(
            proxy,
            {
              value: 1,
              duration: 0.22,
              ease: 'power1.inOut',
            },
            0.06
          );
          tl.addLabel('exploded', 0.30);

          // C. Highlight each of the 5 parts sequentially while fully exploded (0.28 -> 0.78)
          tl.addLabel('screen', 0.33);
          tl.addLabel('battery', 0.43);
          tl.addLabel('motherboard', 0.53);
          tl.addLabel('camera', 0.63);
          tl.addLabel('back-cover', 0.73);

          // Hold full explosion through all 5 part windows
          tl.to(proxy, { value: 1, duration: 0.5 }, 0.28);

          // D. Reassemble (0.78 -> 0.96) and settle assembled before unpin (0.96 -> 1.00)
          tl.to(
            proxy,
            {
              value: 0,
              duration: 0.18,
              ease: 'power1.inOut',
            },
            0.78
          );
          tl.to(proxy, { value: 0, duration: 0.04 }, 0.96);

          desktopTriggerRef.current = tl.scrollTrigger ?? null;

          return () => {
            desktopTriggerRef.current = null;
            scrollExplodeRef.current = null;
            isExplodedStateRef.current = false;
            activePartRef.current = null;
            setIsDesktopPinned(false);
            setTimelineExploded(false);
            setTimelineActivePart(null);
          };
        }
      );

      mm.add(
        '(max-width: 1023px), (prefers-reduced-motion: reduce)',
        () => {
          desktopTriggerRef.current = null;
          scrollExplodeRef.current = null;
          setIsDesktopPinned(false);
        }
      );

      return () => {
        mm.revert();
        desktopTriggerRef.current = null;
        scrollExplodeRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Refresh ScrollTrigger once 3D canvas is ready, fonts are loaded, and stage resizes
  useEffect(() => {
    if (!isDesktopPinned || !canvasReady) return;
    let active = true;
    let lastW = 0;
    let lastH = 0;

    const triggerRefresh = () => {
      if (!active) return;
      ScrollTrigger.refresh();
    };

    triggerRefresh();

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        triggerRefresh();
      });
    }

    const stageEl = pinStageRef.current;
    let ro: ResizeObserver | undefined;
    if (stageEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const w = Math.round(entry.contentRect.width);
        const h = Math.round(entry.contentRect.height);
        if (w !== lastW || h !== lastH) {
          lastW = w;
          lastH = h;
          triggerRefresh();
        }
      });
      ro.observe(stageEl);
    }

    return () => {
      active = false;
      ro?.disconnect();
    };
  }, [isDesktopPinned, canvasReady]);

  const scrollToTimelineLabel = (label: string) => {
    const st = desktopTriggerRef.current;
    if (!st) return;
    const targetY = st.labelToScroll(label);
    if (typeof targetY !== 'number' || Number.isNaN(targetY)) return;
    if (lenis && !reducedMotion) {
      lenis.scrollTo(targetY, { duration: 0.85 });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleToggleExploded = (exploded: boolean) => {
    if (isDesktopPinned && desktopTriggerRef.current) {
      scrollToTimelineLabel(exploded ? 'exploded' : 'assembled');
      return;
    }
    setStaticExploded(exploded);
  };

  const handleSelectPart = (id: ExplodedPartId) => {
    if (isDesktopPinned && desktopTriggerRef.current) {
      scrollToTimelineLabel(id);
      return;
    }
    setStaticActivePart((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="exploded-view"
      aria-labelledby="exploded-heading"
      className="border-b border-border bg-surface-elevated"
    >
      {/* Area A: Normal-flow Heading & Controls (scrolls naturally, NOT pinned) */}
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-6 lg:pt-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Inside The Repair"
            title="Five core modules, repaired with precision"
            description="Scroll through the teardown or select any module to inspect how the phone separates and reassembles."
            titleId="exploded-heading"
            reveal={false}
          />

          <div
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-border bg-surface p-1 shadow-2xs"
            role="group"
            aria-label="3D smartphone configuration"
          >
            <button
              type="button"
              onClick={() => handleToggleExploded(true)}
              aria-pressed={isExploded}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isExploded
                  ? 'bg-accent text-white'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exploded</span>
            </button>
            <button
              type="button"
              onClick={() => handleToggleExploded(false)}
              aria-pressed={!isExploded}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                !isExploded
                  ? 'bg-accent text-white'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Assembled</span>
            </button>
          </div>
        </div>
      </div>

      {/* Area B: Dedicated Pinned Stage on desktop >= 1024px; normal stacked flow below 1024px */}
      <div
        ref={pinStageRef}
        data-exploded-stage
        className="w-full pb-14 lg:h-[calc(100svh-88px)] lg:overflow-hidden lg:pb-6 lg:pt-2"
      >
        <div className="mx-auto grid h-full min-h-0 max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:px-8">
          {/* Left Column: 3D Canvas */}
          <div className="flex min-h-0 flex-col lg:col-span-6 lg:h-full">
            <div className="min-h-0 flex-1">
              <ExplodedPhoneClient
                isExploded={isExploded}
                scrollExplodeRef={scrollExplodeRef}
                activePartId={activePartId}
                onSelectPart={handleSelectPart}
                onCanvasReady={handleCanvasReady}
              />
            </div>
            <p className="mt-2.5 shrink-0 text-center text-xs text-text-secondary">
              {reducedMotion
                ? 'Static view shown for reduced motion. Use the controls above to inspect modules.'
                : isDesktopPinned
                  ? 'Scroll to separate, inspect each module, and reassemble.'
                  : 'Tap Exploded or any module card below to inspect internal layers.'}
            </p>
          </div>

          {/* Right Column: Five Compact Part Cards (active card expands) */}
          <div className="flex min-h-0 flex-col justify-center lg:col-span-6 lg:h-full">
            <ul
              className="flex min-h-0 flex-col gap-2"
              aria-label="Smartphone repair components"
            >
              {siteConfig.explodedComponents.map((part) => (
                <li key={part.id} data-module-card className="min-h-0">
                  <ModuleCardButton
                    part={part}
                    isExpanded={activePartId === part.id}
                    reducedMotion={reducedMotion}
                    onSelect={handleSelectPart}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
