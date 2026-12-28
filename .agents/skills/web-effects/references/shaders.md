# Shader effects
Use React Three Fiber `shaderMaterial` on a plane or mesh. Create uniforms once with `useMemo`, then update `uTime` through the material ref in `useFrame`. Provide a CSS gradient fallback.

Shared vertex shader:
```glsl
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```
For a full-screen background use `gl_Position = vec4(position.xy, 0.0, 1.0);` with a 2 by 2 plane and `frustumCulled={false}`.

## Holo shader
```glsl
uniform float uTime; uniform vec2 uPointer; varying vec2 vUv;
void main() {
  float phase = (vUv.x + vUv.y) * 2.0 + uPointer.x + uTime * 0.1;
  vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (phase + vec3(0.0, 0.33, 0.67)));
  float band = smoothstep(0.4, 0.0, abs(fract(phase) - 0.5));
  gl_FragColor = vec4(mix(vec3(0.08), rainbow, 0.35 + 0.4 * band), 1.0);
}
```

## Domain warping
Noise distorts the coordinates of more noise. Use 4 octaves at most.
```glsl
uniform float uTime; uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vUv * 3.0;
  vec2 q = vec2(fbm(p + uTime * 0.05), fbm(p + 5.2));
  gl_FragColor = vec4(mix(uA, uB, fbm(p + 3.0 * q)), 1.0);
}
```

## God rays
For a flat hero, use angular bands from a light point. For rays blocked by 3D objects, use `GodRays` from `@react-three/postprocessing` with a mesh as the light source.
```glsl
uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
void main() {
  vec2 d = vUv - vec2(0.5, 1.1);
  float a = atan(d.x, -d.y);
  float rays = 0.5 + 0.25 * sin(a * 24.0 + uTime * 0.4) + 0.25 * sin(a * 41.0 - uTime * 0.3);
  float fade = smoothstep(1.3, 0.1, length(d));
  gl_FragColor = vec4(uColor, rays * fade * 0.45);
}
```
Set `transparent` and `depthWrite={false}`.

## Curl noise
Curl of a noise field gives swirling motion without particles bunching up. In 2D, velocity is `(dN/dy, -dN/dx)`.
```js
export function curl(noise2D, x, y, e = 0.001) {
  const dx = (noise2D(x + e, y) - noise2D(x - e, y)) / (2 * e);
  const dy = (noise2D(x, y + e) - noise2D(x, y - e)) / (2 * e);
  return [dy, -dx];
}
```
- `noise2D` comes from `createNoise2D()` in the `simplex-noise` package.
- Draw with `THREE.Points`, update the position array in `useFrame` using `delta`, and set `needsUpdate`.
- Start with about 2,000 particles on desktop and 600 on phones. Wrap particles that leave the view.
- For far larger counts, move the calculation to the GPU.
