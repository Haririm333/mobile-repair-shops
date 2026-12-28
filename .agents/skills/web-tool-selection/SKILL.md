---
name: web-tool-selection
description: Pick the right web animation, 3D or UI library before installing anything. Use when planning a site or feature, when a new library is proposed, or when comparing Three.js, GSAP, Spline, Rive, Motion, Lottie, PixiJS, Babylon.js, shadcn/ui and similar.
---

# Web tool selection

## Process
1. Check package.json and reuse what is installed.
2. Use plain CSS if it can do the job.
3. Otherwise pick one tool per job from the table, and say why.
4. Check its current docs, licence, React version support and bundle cost before installing.

| Tool | Use for | Note |
|---|---|---|
| Three.js | 3D in the browser | Core |
| React Three Fiber | Three.js in React | Core for Next.js |
| GSAP | Timelines and scroll animation | Core |
| Lenis | Smooth scrolling | Off for reduced motion |
| Motion | React UI transitions | Menus, modals, lists |
| Anime.js | General animation | Alternative to GSAP |
| Theatre.js | Choreographed camera and scene motion | Check maintenance first |
| Spline | Quick visual 3D scenes | Less control, watch weight |
| Babylon.js | Game-like 3D apps | Alternative to Three.js |
| OGL | Very small WebGL work | Fewer helpers |
| PixiJS | Heavy 2D graphics | Not for ordinary UI |
| p5.js | Creative sketches | Art and experiments |
| Rive | Interactive vector animation | Needs Rive files |
| Lottie | Playing exported animations | Icons, illustrations |
| shadcn/ui | Forms and components | Code is copied into the project |
| React Bits, Aceternity UI, Magic UI | Ready-made effects | Check licence, restyle |
| WebGL | Browser graphics technology | Not a library to install |
| Shaders | Custom visual effects | Use when a library cannot |

## Avoid
- Two tools doing the same job.
- Two tools animating the same property of one element.
- Loading a 3D library on pages with no 3D.
