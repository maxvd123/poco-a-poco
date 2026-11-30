// Bouwt js/icons.js: alleen de lijniconen (Lucide, ISC-licentie) die in js/wordicons.js gebruikt worden.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { WORDICON } from '../js/wordicons.js';
const dir = new URL('./node_modules/lucide-static/icons/', import.meta.url).pathname;
const out = {}, missing = new Set();
for (const name of new Set(Object.values(WORDICON))) {
  const f = `${dir}${name}.svg`;
  if (!existsSync(f)) { missing.add(name); continue; }
  out[name] = readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[^>]*>|<\/svg>/g, '').replace(/\s*\n\s*/g, '').trim();
}
writeFileSync(new URL('../js/icons.js', import.meta.url), `// Gegenereerd door tools/icons.mjs. Iconen: Lucide (ISC-licentie, lucide.dev).\nexport const ICONS = ${JSON.stringify(out)};\n`);
console.log(`${Object.keys(out).length} iconen; onbekende namen: ${[...missing].join(', ') || 'geen'}`);
