'use client';

import React, { useState } from 'react';
import { Info, MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl } from '@/data/site-config';
import { Button } from './Button';

interface WhatsAppButtonProps {
  label?: string;
  customMessage?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'md' | 'lg';
  darkSurface?: boolean;
  className?: string;
}

export function WhatsAppButton({
  label = 'WhatsApp Us',
  customMessage,
  variant = 'secondary',
  size = 'lg',
  darkSurface = false,
  className = '',
}: WhatsAppButtonProps) {
  const [showDemoNotice, setShowDemoNotice] = useState(false);
  const whatsappUrl = getWhatsAppUrl(customMessage);

  const darkSurfaceClasses = darkSurface
    ? 'border-slate-700 text-white hover:border-[#60A5FA] hover:bg-slate-800/80'
    : '';
  const iconColorClass = darkSurface ? 'text-[#60A5FA]' : 'text-accent';

  if (whatsappUrl) {
    return (
      <Button
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        size={size}
        className={`${darkSurfaceClasses} ${className}`.trim()}
      >
        <MessageCircle className={`h-4 w-4 ${iconColorClass}`} aria-hidden="true" />
        {label}
      </Button>
    );
  }

  return (
    <div className="relative inline-flex flex-col">
      <Button
        type="button"
        variant={variant}
        size={size}
        className={`${darkSurfaceClasses} ${className}`.trim()}
        onClick={() => setShowDemoNotice((prev) => !prev)}
        aria-expanded={showDemoNotice}
      >
        <MessageCircle className={`h-4 w-4 ${iconColorClass}`} aria-hidden="true" />
        {label}
      </Button>

      {showDemoNotice ? (
        <div
          role="status"
          className={`mt-2.5 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed shadow-md sm:max-w-xs ${
            darkSurface
              ? 'border-slate-700 bg-slate-800 text-slate-300'
              : 'border-border-strong bg-surface text-text-secondary'
          }`}
        >
          <Info
            className={`mt-0.5 h-4 w-4 shrink-0 ${iconColorClass}`}
            aria-hidden="true"
          />
          <p className="flex-1">
            <span className={`font-medium ${darkSurface ? 'text-white' : 'text-text'}`}>
              Concept demo only:
            </span>{' '}
            No live WhatsApp number is configured yet. Set{' '}
            <code
              className={`rounded px-1 py-0.5 text-[11px] ${
                darkSurface
                  ? 'bg-slate-900 text-[#60A5FA]'
                  : 'bg-surface-elevated text-accent'
              }`}
            >
              whatsappNumber
            </code>{' '}
            in{' '}
            <code
              className={`rounded px-1 py-0.5 text-[11px] ${
                darkSurface ? 'bg-slate-900 text-slate-200' : 'bg-surface-elevated'
              }`}
            >
              site-config.ts
            </code>{' '}
            to activate direct chat.
          </p>
          <button
            type="button"
            onClick={() => setShowDemoNotice(false)}
            aria-label="Dismiss WhatsApp demo notice"
            className={`rounded p-1 cursor-pointer ${
              darkSurface
                ? 'text-slate-300 hover:bg-slate-900 hover:text-white'
                : 'text-text-secondary hover:bg-surface-elevated hover:text-text'
            }`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
