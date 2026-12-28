---
name: scroll-animation
description: Add GSAP ScrollTrigger and Lenis smooth scrolling in Next.js. Use for scroll-driven animation, parallax, reveals, pinned sections or moving a 3D camera on scroll.
---

# Scroll animation

## Setup
- Register once in a client file: `gsap.registerPlugin(useGSAP, ScrollTrigger)`.
- Animate inside `useGSAP(() => {...}, { scope: ref })` so animations are cleaned up.

## Lenis with GSAP
- Use `<ReactLenis root options={{ autoRaf: false }}>` from `lenis/react`.
- In an effect: add `(t) => lenis.raf(t * 1000)` to `gsap.ticker`, call `gsap.ticker.lagSmoothing(0)`, and subscribe `lenis.on('scroll', ScrollTrigger.update)`.
- Remove the ticker callback and listener on cleanup.

## 3D on scroll
- Write ScrollTrigger progress to a ref, then read that ref in `useFrame`.

## Rules
- Prefer animating `transform` and `opacity`.
- Use `gsap.matchMedia()` to turn off motion for `prefers-reduced-motion: reduce` and simplify on small screens.
- Do not enable Lenis when reduced motion is requested.
