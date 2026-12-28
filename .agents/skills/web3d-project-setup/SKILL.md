---
name: web3d-project-setup
description: Set up a Next.js, TypeScript, Tailwind and React Three Fiber project. Use when starting a new 3D or animated website, adding these libraries, or organising project folders.
---

# Project setup

## Steps
1. If a project already exists, read package.json first and keep its versions and package manager.
2. Otherwise run `npx create-next-app@latest <name> --typescript --tailwind --app --src-dir`.
3. Install `npm i three @react-three/fiber @react-three/drei gsap @gsap/react lenis` and `npm i -D @types/three`.
4. Check peer dependencies: React Three Fiber 9 goes with React 19, version 8 with React 18.

## Structure
- `src/app/` pages and metadata
- `src/components/sections/` HTML page sections
- `src/components/three/` canvas, scenes, models
- `public/models/` compressed GLB files

## Rules
- Keep pages as Server Components. Add `'use client'` only to files using hooks, the canvas or animation.
- With Tailwind 4, use `@import "tailwindcss";` in the global CSS.
- Finish with `npm run build` and fix all errors.
