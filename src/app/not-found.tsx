import React from 'react';
import { ArrowLeft, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-16 text-center">
      <div className="max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent">
          <Wrench className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          404 &middot; Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-text">
          Page not available
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          The requested page does not exist on this Mobile Repair Shops concept
          demo.
        </p>
        <div className="mt-7">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Button>
        </div>
      </div>
    </main>
  );
}
