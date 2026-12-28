---
name: r3f-3d-scenes
description: Build 3D scenes with Three.js, React Three Fiber and Drei. Use for canvases, models, cameras, lights, materials, product viewers or 3D hero sections.
---

# 3D scenes

## Canvas
- Put `<Canvas>` in a client component. Load it with `next/dynamic` and `ssr: false`, called from another client component.
- Give the parent an explicit height, or the canvas will not be visible.
- Set `dpr={[1, 1.5]}` and wrap models in `<Suspense>` with a poster or loader.

## Scene
- Light with Drei `<Environment>` plus one directional light. Use `<ContactShadows>` for grounding.
- Load models with `useGLTF` and call `useGLTF.preload`.

## Animation loop
- Mutate refs inside `useFrame`, using `delta` so speed is frame-rate independent.
- Never call React state setters or create new vectors or materials every frame.

## Page behaviour
- Keep headings and buttons in HTML above the canvas.
- Do not let orbit controls block scrolling on touch screens.
