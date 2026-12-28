'use client';

import React, { useEffect, useState } from 'react';
import { Menu, Wrench, X } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { Button } from '@/components/ui/Button';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) =>
      item.href.replace('#', '')
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 text-text transition-colors hover:text-accent"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-text transition-colors group-hover:border-accent/40 group-hover:text-accent">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-heading text-base font-semibold tracking-tight sm:text-[17px]">
            {siteConfig.brandName}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#EFF6FF] text-accent'
                    : 'text-text-secondary hover:bg-surface-elevated hover:text-text'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="#book-repair" variant="primary" size="md">
            Book Repair
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-strong bg-surface text-text transition-colors hover:border-accent/50 hover:text-accent md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-menu"
          className="border-t border-border bg-surface px-4 pb-5 pt-3 shadow-md md:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1.5"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] text-accent'
                      : 'text-text-secondary hover:bg-surface-elevated hover:text-text'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="mt-2 border-t border-border pt-3">
              <Button
                href="#book-repair"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book Repair
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
