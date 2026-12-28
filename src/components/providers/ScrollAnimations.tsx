'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { usePrefersReducedMotion } from '@/components/three/webgl';

/**
 * Coordinates the How It Works timeline line draw and restrained section/card fade-up reveals
 * within a single GSAP matchMedia context. Fully skipped when `prefers-reduced-motion: reduce`.
 */
export function ScrollAnimations({ children }: { children: React.ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const scopeEl = mainRef.current;
      if (!scopeEl) return;

      const mm = gsap.matchMedia();

      // How It Works timeline line draw (desktop horizontal)
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const line = scopeEl.querySelector<HTMLElement>(
            '[data-timeline-line-desktop]'
          );
          if (!line) return;
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#how-it-works',
                start: 'top 74%',
                end: 'bottom 76%',
                scrub: 0.45,
              },
            }
          );
        }
      );

      // How It Works timeline line draw (mobile/tablet vertical)
      mm.add(
        '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        () => {
          const line = scopeEl.querySelector<HTMLElement>(
            '[data-timeline-line-mobile]'
          );
          if (!line) return;
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#how-it-works',
                start: 'top 75%',
                end: 'bottom 75%',
                scrub: 0.45,
              },
            }
          );
        }
      );

      // Subtle, one-shot fade-up reveals across headings, card groups, and content blocks
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const headings = gsap.utils.toArray<HTMLElement>(
          '[data-reveal-heading]',
          scopeEl
        );
        headings.forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 18,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        });

        const groups = gsap.utils.toArray<HTMLElement>(
          '[data-reveal-group]',
          scopeEl
        );
        groups.forEach((group) => {
          const items = Array.from(group.children) as HTMLElement[];
          if (items.length === 0) return;
          gsap.from(items, {
            opacity: 0,
            y: 18,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          });
        });

        const blocks = gsap.utils.toArray<HTMLElement>(
          '[data-reveal-block]',
          scopeEl
        );
        blocks.forEach((block) => {
          gsap.from(block, {
            opacity: 0,
            y: 18,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              once: true,
            },
          });
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: mainRef, dependencies: [reducedMotion] }
  );

  return (
    <main ref={mainRef} id="main-content" className="flex-1">
      {children}
    </main>
  );
}
