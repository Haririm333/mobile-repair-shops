'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePrefersReducedMotion } from '@/components/three/webgl';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white font-semibold hover:bg-accent-hover shadow-sm',
  secondary:
    'bg-surface text-text border border-border-strong hover:border-accent/50 hover:bg-surface-elevated shadow-xs',
  outline:
    'bg-transparent text-text border border-border-strong hover:border-accent/60 hover:bg-surface-elevated',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    const inner = innerRef.current;
    if (!magnetic || reducedMotion || !el || !inner) {
      if (inner) inner.style.transform = '';
      return;
    }

    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const clamp = (val: number, max: number) =>
      Math.max(-max, Math.min(max, val));

    const handleMove = (event: Event) => {
      const e = event as PointerEvent;
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const dx = clamp((e.clientX - rect.left - rect.width / 2) * 0.18, 8);
      const dy = clamp((e.clientY - rect.top - rect.height / 2) * 0.18, 6);
      inner.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };

    const handleReset = () => {
      inner.style.transform = '';
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleReset);
    el.addEventListener('blur', handleReset);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleReset);
      el.removeEventListener('blur', handleReset);
      inner.style.transform = '';
    };
  }, [magnetic, reducedMotion]);

  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap';
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  const innerSpan = (
    <span
      ref={innerRef}
      className="inline-flex items-center gap-2 transition-transform duration-200 ease-out will-change-transform"
    >
      {children}
    </span>
  );

  if ('href' in props && typeof props.href === 'string') {
    const { href, ...anchorProps } = props;
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a
          ref={(node) => {
            wrapperRef.current = node;
          }}
          href={href}
          className={classes}
          {...anchorProps}
        >
          {innerSpan}
        </a>
      );
    }
    return (
      <Link
        ref={(node) => {
          wrapperRef.current = node;
        }}
        href={href}
        className={classes}
        {...anchorProps}
      >
        {innerSpan}
      </Link>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(node) => {
        wrapperRef.current = node;
      }}
      type={buttonProps.type ?? 'button'}
      className={classes}
      {...buttonProps}
    >
      {innerSpan}
    </button>
  );
}
