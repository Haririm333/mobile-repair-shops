const args = process.argv.slice(2);
if (args.length !== 3 || !args.every(c => /^#[0-9a-f]{6}$/i.test(c))) {
  console.error('Usage: node contrast.mjs "#dark" "#accent" "#light"');
  process.exit(1);
}
const lum = h => [1, 3, 5]
  .map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const [d, a, l] = args;
for (const [name, x, y] of [["dark/light", d, l], ["accent/dark", a, d], ["accent/light", a, l]]) {
  const r = ratio(x, y);
  const verdict = r >= 4.5 ? "body text OK" : r >= 3 ? "large text only" : "decoration only";
  console.log(`${name}: ${r.toFixed(2)}:1 ${verdict}`);
}
