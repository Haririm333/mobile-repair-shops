---
name: model-optimization
description: Compress and prepare GLB and glTF models for the web. Use when adding a 3D model, exporting from Blender, or when a 3D page loads slowly.
---

# Model optimisation

1. In Blender, apply transforms, remove hidden geometry and export as GLB.
2. Inspect: `npx @gltf-transform/cli inspect model.glb`
3. Optimise: `npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp --texture-size 1024`
4. Optionally create a component: `npx gltfjsx model.opt.glb --types`
5. Compare before and after visually; keep the original file.

Aim for under about 3 MB per model. Confirm every model and texture is licensed for commercial use.
