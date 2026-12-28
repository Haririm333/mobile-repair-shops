import React from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { HeroPhoneClient } from '@/components/three/HeroPhoneClient';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-bg pb-14 pt-8 sm:pb-20 sm:pt-12 lg:py-20"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy & CTAs (first on mobile, left on desktop) */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary shadow-2xs">
            <ShieldAlert className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{siteConfig.demoLabel}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-text sm:text-4xl lg:text-[2.85rem]"
          >
            Cracked screen? Dead battery? We fix it.
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base">
            From broken screens to battery problems, get your phone diagnosed and
            repaired by experienced technicians. Simple booking, transparent
            estimates, and hassle-free service.
          </p>

          <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-start">
            <Button
              href="#book-repair"
              variant="primary"
              size="lg"
              magnetic
              data-magnetic-cta
              className="w-full sm:w-auto"
            >
              Book Repair
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <WhatsAppButton
              label="WhatsApp Us"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>

          <p className="mt-5 text-xs text-text-secondary">
            Demonstration website for independent mobile repair shops — sample
            prices and placeholder contact details.
          </p>
        </div>

        {/* Device Showcase (second on mobile, right on desktop) */}
        <div className="lg:col-span-5">
          <HeroPhoneClient />
        </div>
      </div>
    </section>
  );
}
