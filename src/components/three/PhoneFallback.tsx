import React from 'react';

interface PhoneFallbackProps {
  variant?: 'hero' | 'exploded';
  activePartId?: string;
}

/**
 * Crisp static SVG/CSS smartphone illustration.
 * Serves as the WebGL-unavailable and Suspense fallback across light theme surfaces.
 */
export function PhoneFallback({
  variant = 'hero',
  activePartId,
}: PhoneFallbackProps) {
  if (variant === 'exploded') {
    const layers = [
      { id: 'screen', label: 'OLED Display', zLabel: 'Layer 1' },
      { id: 'battery', label: 'Li-Ion Battery', zLabel: 'Layer 2' },
      { id: 'motherboard', label: 'Logic Board', zLabel: 'Layer 3' },
      { id: 'camera', label: 'Camera Array', zLabel: 'Layer 4' },
      { id: 'back-cover', label: 'Back Enclosure', zLabel: 'Layer 5' },
    ];

    return (
      <div
        className="relative flex w-full flex-col items-center justify-center rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
        role="img"
        aria-label="Smartphone internal layer diagram showing Screen, Battery, Motherboard, Camera, and Back Cover"
      >
        <div className="relative flex w-full max-w-[260px] flex-col gap-2.5">
          {layers.map((layer) => {
            const isActive = activePartId === layer.id;
            return (
              <div
                key={layer.id}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-200 ${
                  isActive
                    ? 'border-accent bg-[#EFF6FF] text-text shadow-xs'
                    : 'border-border bg-surface-elevated text-text-secondary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isActive ? 'bg-accent' : 'bg-border-strong'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-semibold text-text">
                    {layer.label}
                  </span>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                  {layer.zLabel}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-center text-xs text-text-secondary">
          5-layer modular smartphone architecture
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto flex h-[360px] w-full max-w-[300px] items-center justify-center sm:h-[430px] sm:max-w-[340px]"
      role="img"
      aria-label="Smartphone repair diagnostic preview device"
    >
      {/* Device Chassis */}
      <div className="relative h-[340px] w-[176px] rounded-[34px] border-2 border-slate-300 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 p-2.5 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.22)] sm:h-[396px] sm:w-[204px]">
        {/* Side hardware buttons */}
        <span
          className="absolute -left-[4px] top-20 h-8 w-[3px] rounded-l bg-slate-400"
          aria-hidden="true"
        />
        <span
          className="absolute -left-[4px] top-32 h-11 w-[3px] rounded-l bg-slate-400"
          aria-hidden="true"
        />
        <span
          className="absolute -right-[4px] top-24 h-12 w-[3px] rounded-r bg-slate-400"
          aria-hidden="true"
        />

        {/* Display glass */}
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[26px] border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-3 sm:p-4">
          {/* Top sensor pill */}
          <div className="mx-auto flex h-4 w-16 items-center justify-end rounded-full bg-slate-950 px-2">
            <span className="h-2 w-2 rounded-full bg-blue-400/70" />
          </div>

          {/* Minimal diagnostic interface preview */}
          <div className="my-auto space-y-2.5 sm:space-y-3">
            <div className="rounded-xl border border-slate-700 bg-slate-800/90 p-2.5 sm:p-3">
              <div className="flex items-center justify-between gap-2 text-[9px] font-medium uppercase tracking-wide text-blue-300 sm:text-[10px]">
                <span>Diagnostics</span>
                <span className="shrink-0">Ready</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-950">
                <div className="h-full w-4/5 rounded-full bg-blue-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              <div className="rounded-lg border border-slate-700 bg-slate-800/75 p-2 sm:p-2.5">
                <div className="text-[9px] text-slate-400 sm:text-[10px]">
                  Display
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-white sm:text-xs">
                  OLED Check
                </div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/75 p-2 sm:p-2.5">
                <div className="text-[9px] text-slate-400 sm:text-[10px]">
                  Battery
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-white sm:text-xs">
                  Cell Health
                </div>
              </div>
            </div>
          </div>

          {/* Bottom home bar */}
          <div className="mx-auto h-1 w-16 rounded-full bg-slate-500/50" />
        </div>
      </div>
    </div>
  );
}
