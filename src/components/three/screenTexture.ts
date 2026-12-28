import * as THREE from 'three';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Programmatically renders a sharp, illuminated repair-status UI onto an HTML Canvas
 * and returns a Three.js CanvasTexture configured in sRGB color space.
 */
export function createScreenDisplayTexture(
  maxAnisotropy = 8
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  // Aspect ratio matches display geometry (1.43 : 3.17 -> ~1024 x 2270)
  const width = 1024;
  const height = 2270;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const BLUE = '#1D4ED8';
  const WHITE = '#FFFFFF';
  const SURFACE_SUBTLE = '#F1F5F9';
  const BORDER = '#CBD5E1';
  const INK = '#0F172A';
  const MUTED = '#334155';
  const BLUE_TINT = '#DBEAFE';
  const BLUE_RING = '#BFDBFE';

  // Base crisp white OLED background
  ctx.fillStyle = WHITE;
  ctx.fillRect(0, 0, width, height);

  // Subtle top header tint
  ctx.fillStyle = SURFACE_SUBTLE;
  ctx.fillRect(0, 0, width, 240);

  // --- TOP STATUS AREA ---
  ctx.fillStyle = INK;
  ctx.font = '700 44px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:41', 76, 128);

  // Signal bars (right side)
  const barX = 768;
  const barHeights = [14, 21, 28, 35];
  barHeights.forEach((bh, idx) => {
    drawRoundedRectPath(ctx, barX + idx * 14, 145 - bh, 8, bh, 3);
    ctx.fillStyle = INK;
    ctx.fill();
  });

  // Wi-Fi arc icon
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(854, 142, 22, -Math.PI * 0.78, -Math.PI * 0.22);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(854, 142, 12, -Math.PI * 0.76, -Math.PI * 0.24);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(854, 142, 4, 0, Math.PI * 2);
  ctx.fill();

  // Battery icon
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  drawRoundedRectPath(ctx, 892, 113, 56, 30, 7);
  ctx.stroke();
  ctx.fillStyle = INK;
  drawRoundedRectPath(ctx, 898, 119, 44, 18, 4);
  ctx.fill();
  drawRoundedRectPath(ctx, 951, 123, 5, 10, 2);
  ctx.fill();

  // Hairline under top zone
  ctx.fillStyle = BORDER;
  ctx.fillRect(64, 240, width - 128, 2);

  // --- MAIN CONTENT ---
  // Top pill label
  drawRoundedRectPath(ctx, width / 2 - 175, 326, 350, 62, 31);
  ctx.fillStyle = BLUE_TINT;
  ctx.fill();
  ctx.fillStyle = BLUE;
  ctx.font = '700 28px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SYSTEM REPORT', width / 2, 359);

  // Heading: DEVICE DIAGNOSTICS
  ctx.fillStyle = INK;
  ctx.font = '700 58px Manrope, Inter, system-ui, sans-serif';
  ctx.fillText('DEVICE DIAGNOSTICS', width / 2, 468);

  // Prominent blue circular completion indicator
  const cx = width / 2;
  const cy = 720;

  ctx.beginPath();
  ctx.arc(cx, cy, 158, 0, Math.PI * 2);
  ctx.fillStyle = BLUE_RING;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 122, 0, Math.PI * 2);
  ctx.fillStyle = BLUE;
  ctx.fill();

  // Crisp white checkmark inside blue circle
  ctx.strokeStyle = WHITE;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 48, cy + 4);
  ctx.lineTo(cx - 12, cy + 40);
  ctx.lineTo(cx + 54, cy - 36);
  ctx.stroke();

  // Status: Repair completed
  ctx.fillStyle = INK;
  ctx.font = '700 66px Manrope, Inter, system-ui, sans-serif';
  ctx.fillText('Repair completed', cx, 964);

  // Subtitle: All systems checked.
  ctx.fillStyle = MUTED;
  ctx.font = '600 40px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillText('All systems checked.', cx, 1040);

  // Clean progress indicator
  const barLeft = 104;
  const barWidth = width - 208;
  const barTop = 1144;

  ctx.fillStyle = MUTED;
  ctx.font = '600 32px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Diagnostic verification', barLeft, barTop - 34);

  ctx.fillStyle = BLUE;
  ctx.font = '700 32px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('100%', barLeft + barWidth, barTop - 34);

  drawRoundedRectPath(ctx, barLeft, barTop, barWidth, 24, 12);
  ctx.fillStyle = BORDER;
  ctx.fill();

  drawRoundedRectPath(ctx, barLeft, barTop, barWidth, 24, 12);
  ctx.fillStyle = BLUE;
  ctx.fill();

  // Two simple status rows: Display — Passed, Battery — Passed
  const rows = [
    { label: 'Display', status: 'Passed', y: 1256 },
    { label: 'Battery', status: 'Passed', y: 1456 },
  ];

  rows.forEach((row) => {
    drawRoundedRectPath(ctx, 88, row.y, width - 176, 164, 28);
    ctx.fillStyle = SURFACE_SUBTLE;
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Left module label
    ctx.fillStyle = INK;
    ctx.font = '600 44px Manrope, Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, 140, row.y + 84);

    // Right Passed badge + mini blue checkmark
    drawRoundedRectPath(ctx, width - 356, row.y + 46, 220, 72, 36);
    ctx.fillStyle = BLUE_TINT;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(width - 312, row.y + 82, 20, 0, Math.PI * 2);
    ctx.fillStyle = BLUE;
    ctx.fill();

    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(width - 321, row.y + 82);
    ctx.lineTo(width - 314, row.y + 89);
    ctx.lineTo(width - 302, row.y + 75);
    ctx.stroke();

    ctx.fillStyle = BLUE;
    ctx.font = '600 32px Inter, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.status, width - 278, row.y + 84);
  });

  // Subtle verification summary caption below cards
  ctx.fillStyle = MUTED;
  ctx.font = '600 32px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Touch, brightness & charging verified', cx, 1712);

  // --- BOTTOM AREA ---
  ctx.fillStyle = BORDER;
  ctx.fillRect(88, 1980, width - 176, 3);

  ctx.fillStyle = MUTED;
  ctx.font = '700 34px Manrope, Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('M O B I L E   R E P A I R', cx, 2056);

  // Minimal navigation / home indicator bar
  drawRoundedRectPath(ctx, cx - 150, 2158, 300, 14, 7);
  ctx.fillStyle = '#64748B';
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  return texture;
}
