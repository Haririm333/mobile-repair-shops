# Interactions

## Magnetic button
Moves a little towards the pointer. Keep the pull under 10 px. Put it on an inner span so the click area stays still.
```js
export function magnetic(button, strength = 0.2) {
  const inner = button.querySelector('span');
  const move = (e) => {
    const r = button.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    inner.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => { inner.style.transform = ''; };
  button.addEventListener('pointermove', move);
  button.addEventListener('pointerleave', reset);
  return () => {
    button.removeEventListener('pointermove', move);
    button.removeEventListener('pointerleave', reset);
  };
}
```
CSS: `button span { display: inline-block; transition: transform .2s ease-out; }`

## Spotlight hover
```js
export function spotlight(card) {
  const move = (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  card.addEventListener('pointermove', move);
  return () => card.removeEventListener('pointermove', move);
}
```
```css
.card { position: relative; overflow: hidden; }
.card::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: radial-gradient(240px circle at var(--x) var(--y),
    color-mix(in srgb, var(--accent) 25%, transparent), transparent 70%);
  transition: opacity .2s;
}
.card:hover::after { opacity: 1; }
```

## Letter parallax
Split a short headline only. Give the heading an `aria-label` and hide the letter spans with `aria-hidden="true"`. Keep words unbroken with `white-space: nowrap` on each word.
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function letterParallax(heading) {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to(heading.querySelectorAll('span[aria-hidden]'), {
      y: (i) => -10 - (i % 3) * 15,
      ease: 'none',
      scrollTrigger: { trigger: heading, start: 'top 70%', end: 'bottom top', scrub: true },
    });
  });
  return () => mm.revert();
}
```
Each letter is `<span aria-hidden="true">A</span>` with `display: inline-block`.
