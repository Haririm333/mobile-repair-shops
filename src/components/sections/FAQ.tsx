'use client';

import React, { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqItems[0].id);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = siteConfig.faqItems.length;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      buttonRefs.current[(index + 1) % count]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      buttonRefs.current[(index - 1 + count) % count]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      buttonRefs.current[count - 1]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-border/70 bg-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions answered"
          description="Straightforward information about repair times, pricing estimates, and device safety."
          align="center"
          titleId="faq-heading"
        />

        <div data-reveal-block className="mt-10 space-y-3">
          {siteConfig.faqItems.map((item, index) => {
            const isExpanded = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isExpanded
                    ? 'border-border-strong bg-surface shadow-sm'
                    : 'border-border bg-surface shadow-2xs hover:border-border-strong'
                }`}
              >
                <h3>
                  <button
                    ref={(el) => {
                      buttonRefs.current[index] = el;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-text cursor-pointer sm:px-6 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-accent' : 'text-text-secondary'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isExpanded}
                  className="px-5 pb-5 sm:px-6"
                >
                  <p className="border-t border-border/80 pt-3.5 text-sm leading-relaxed text-text-secondary">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
