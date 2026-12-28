import React from 'react';
import {
  CalendarCheck,
  PackageCheck,
  SearchCheck,
  Wrench,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { SectionHeading } from '@/components/ui/SectionHeading';

const stepIcons = {
  'calendar-check': CalendarCheck,
  'search-check': SearchCheck,
  wrench: Wrench,
  'package-check': PackageCheck,
} as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-border bg-surface-elevated py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Four straightforward steps to a working phone"
          description="From initial enquiry to handing back your tested device, every stage stays simple and predictable."
          titleId="how-it-works-heading"
        />

        <div className="relative mt-12">
          {/* Desktop horizontal connecting track (center of Step 01 icon to center of Step 04 icon) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-7 right-[calc(25%-46px)] top-7 hidden h-0.5 bg-border-strong/70 lg:block"
          >
            <div
              data-timeline-line-desktop
              className="h-full w-full origin-left bg-accent/65"
            />
          </div>

          {/* Mobile/Tablet vertical connecting track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-7 top-7 w-0.5 bg-border-strong/70 lg:hidden"
          >
            <div
              data-timeline-line-mobile
              className="h-full w-full origin-top bg-accent/65"
            />
          </div>

          <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-6">
            {siteConfig.processSteps.map((item) => {
              const Icon = stepIcons[item.iconName];
              return (
                <li
                  key={item.step}
                  className="relative flex items-start gap-4 pl-0 lg:flex-col lg:gap-5"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-strong bg-surface text-text shadow-xs">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>

                  {/* Step Content Card */}
                  <div className="flex-1 rounded-2xl border border-border bg-surface p-5 shadow-xs lg:w-full">
                    <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
                      Step {item.step}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
