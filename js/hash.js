// Vaste sleutel per Spaanse tekst, voor de audiobestanden.
export function audioKey(text) {
  let h = 0x811c9dc5;
  for (const ch of new TextEncoder().encode(text.replace(/[«»]/g, '').trim())) { h ^= ch; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
