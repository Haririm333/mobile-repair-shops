import React from 'react';
import { siteConfig } from '@/data/site-config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border/70 bg-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Repair Services"
            title="Common mobile phone repairs"
            description="Clear service categories with illustrative sample starting prices so customers know what to expect before visiting."
            titleId="services-heading"
          />
          <p className="text-xs font-medium text-text-secondary sm:text-right">
            All listed figures are illustrative <strong className="text-text">Sample Prices</strong>.
          </p>
        </div>

        <div
          data-reveal-group
          className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {siteConfig.repairServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
