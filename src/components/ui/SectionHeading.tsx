import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  titleId?: string;
  reveal?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  titleId,
  reveal = true,
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={alignment} {...(reveal ? { 'data-reveal-heading': '' } : {})}>
      <p
        className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-secondary ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-accent"
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-2.5 text-2xl font-semibold leading-[1.2] tracking-tight text-text sm:text-3xl lg:text-[2.125rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-[15px] leading-relaxed text-text-secondary sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
