import React from 'react';
import { Clock, MapPin, Phone, Wrench } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-[#60A5FA]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight text-white">
                {siteConfig.brandName}
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                {siteConfig.demoLabel}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.demoSummary}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {siteConfig.placeholderBusiness.notice}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-[#60A5FA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#price-estimator"
                  className="inline-block py-0.5 text-slate-300 transition-colors hover:text-[#60A5FA]"
                >
                  Price Estimator
                </a>
              </li>
              <li>
                <a
                  href="#book-repair"
                  className="inline-block py-0.5 text-slate-300 transition-colors hover:text-[#60A5FA]"
                >
                  Book Repair
                </a>
              </li>
            </ul>
          </div>

          {/* Placeholder contact details */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                Shop Contact (Placeholder)
              </h2>
              <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-[#60A5FA]">
                Sample Info
              </span>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>{siteConfig.placeholderBusiness.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>{siteConfig.placeholderBusiness.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>{siteConfig.placeholderBusiness.phone}</span>
              </li>
            </ul>

            <div className="mt-5">
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="outline"
                size="md"
                darkSurface
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.brandName}. Concept Demo — Not a live repair
            business.
          </p>
          <p>Search engine indexing disabled (noindex, nofollow).</p>
        </div>
      </div>
    </footer>
  );
}
