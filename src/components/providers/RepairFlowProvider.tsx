'use client';

import React, { createContext, useCallback, useContext, useRef } from 'react';
import { useLenis } from 'lenis/react';
import type { PhoneBrand, RepairProblem } from '@/data/repair-pricing';
import { usePrefersReducedMotion } from '@/components/three/webgl';

type PrefillHandler = (problem: RepairProblem, brand?: PhoneBrand) => void;

interface RepairFlowContextValue {
  subscribePrefill: (handler: PrefillHandler) => () => void;
  selectRepairForBooking: (problem: RepairProblem, brand?: PhoneBrand) => void;
}

const RepairFlowContext = createContext<RepairFlowContextValue | null>(null);

export function RepairFlowProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const listenersRef = useRef<Set<PrefillHandler>>(new Set());
  const lenis = useLenis();
  const reducedMotion = usePrefersReducedMotion();

  const subscribePrefill = useCallback((handler: PrefillHandler) => {
    listenersRef.current.add(handler);
    return () => {
      listenersRef.current.delete(handler);
    };
  }, []);

  const selectRepairForBooking = useCallback(
    (problem: RepairProblem, brand?: PhoneBrand) => {
      listenersRef.current.forEach((handler) => handler(problem, brand));
      if (lenis && !reducedMotion) {
        lenis.scrollTo('#book-repair', { offset: -76 });
        return;
      }
      const bookingSection = document.getElementById('book-repair');
      if (bookingSection) {
        bookingSection.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [lenis, reducedMotion]
  );

  return (
    <RepairFlowContext.Provider
      value={{ subscribePrefill, selectRepairForBooking }}
    >
      {children}
    </RepairFlowContext.Provider>
  );
}

export function useRepairFlow() {
  const ctx = useContext(RepairFlowContext);
  if (!ctx) {
    throw new Error('useRepairFlow must be used inside RepairFlowProvider');
  }
  return ctx;
}
