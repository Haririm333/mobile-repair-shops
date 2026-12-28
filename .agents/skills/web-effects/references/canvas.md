# Canvas effects

## Canvas textures
Draw grain once into a small tile and repeat it. Do not redraw every frame.
```js
export function grain(element, size = 128, alpha = 18) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data.set([v, v, v, alpha], i);
  }
  ctx.putImageData(img, 0, 0);
  element.style.backgroundImage = `url(${c.toDataURL()})`;
}
```
Apply to an overlay with `pointer-events: none`. Check text contrast afterwards. For paper or fabric, draw faint lines or dots into the same tile.

## ASCII preloader
Show it only while something is really loading, such as a 3D model. Never add a fake delay.
```js
export function asciiBar(progress, width = 20) {
  const p = Math.min(1, Math.max(0, progress));
  const n = Math.round(p * width);
  return `[${'#'.repeat(n)}${'.'.repeat(width - n)}] ${Math.round(p * 100)}%`;
}
```
- Render in a `<pre aria-hidden="true">` with a monospace font, plus a hidden `role="status"` saying "Loading".
- Drive `progress` from Drei `useProgress` (its value is 0 to 100, so divide by 100).
- Remove on completion and on error, showing the fallback image if loading fails.
