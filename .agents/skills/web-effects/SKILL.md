---
name: web-effects
description: Add interactive and visual web effects to Next.js or plain sites, including magnetic buttons, spotlight hover, letter parallax, canvas textures, ASCII preloader, holographic shader, god rays, curl noise and domain warping. Use when a site should feel alive, premium or animated, or when any of these effects is mentioned.
---

# Web effects

## Choose
| Need | Effect | Reference |
|---|---|---|
| Better call to action | Magnetic button | interactions.md |
| Cards that react | Spotlight hover | interactions.md |
| Lively headline | Letter parallax | interactions.md |
| Grain or paper feel | Canvas textures | canvas.md |
| Creative loading screen | ASCII preloader | canvas.md |
| Foil or rainbow surface | Holo shader | shaders.md |
| Light beams | God rays | shaders.md |
| Swirling particles | Curl noise | shaders.md |
| Liquid background | Domain warping | shaders.md |

Read only the reference you need.

## Rules
1. Use at most one large background effect and one small interaction per page.
2. Keep text and buttons as real HTML, readable over every frame of the effect.
3. Reduced motion (`prefers-reduced-motion: reduce`): show a still state.
4. Touch devices: check `(hover: hover) and (pointer: fine)` before adding cursor effects.
5. Pause animation loops when off screen (IntersectionObserver) or the tab is hidden.
6. Cap pixel ratio at 1.5 and use fewer particles on small screens.
7. Clean up listeners, animation frames, observers and WebGL resources on unmount.
8. In Next.js, put effect code in `'use client'` components and touch `window` only in effects.

## Workflow
Confirm the goal and business mood, pick the effect, build it in its own component, use the site's colour tokens, add the still fallback, run the build, then test on a phone.
