export function recommendSize({ heightCm = 175, chestCm = 96, fit = 'regular' }) {
  const h = Number(heightCm), c = Number(chestCm);
  if (!Number.isFinite(h) || !Number.isFinite(c) || h < 120 || c < 65) throw new Error('Enter valid height (cm) and chest (cm)');
  const adj = fit === 'slim' ? -2 : fit === 'oversized' ? 4 : 0;
  const eff = c + adj;
  const size = eff < 88 ? 'XS' : eff < 94 ? 'S' : eff < 100 ? 'M' : eff < 106 ? 'L' : eff < 114 ? 'XL' : 'XXL';
  const confidence = Number(Math.max(0.72, Math.min(0.98, 1 - Math.abs(h - 175) / 260)).toFixed(2));
  return { size, fit, heightCm: h, chestCm: c, confidence, note: `Recommended ${size} (${fit} drape) for ${h}cm / ${c}cm chest.` };
}