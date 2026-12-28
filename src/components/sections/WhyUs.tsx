import React from 'react';
import { Clock, Receipt, ShieldCheck, UserCheck } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { SectionHeading } from '@/components/ui/SectionHeading';

const whyUsIcons = {
  'user-check': UserCheck,
  'shield-check': ShieldCheck,
  receipt: Receipt,
  clock: Clock,
} as const;

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="border-b border-border bg-surface-elevated py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built around trust, clarity, and care"
          description="Practical standards customers look for when handing over an everyday device."
          titleId="why-us-heading"
        />

        <div
          data-reveal-group
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {siteConfig.whyUsPoints.map((point) => {
            const Icon = whyUsIcons[point.iconName];
            return (
              <div
                key={point.title}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated text-text">
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-text">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
