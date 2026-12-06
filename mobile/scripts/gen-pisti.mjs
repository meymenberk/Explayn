// Generates the Pişti rulebook art with fal.ai: raw model outputs only (cards, card back, table).
// Run from mobile/:  node --env-file=../.env scripts/gen-pisti.mjs [job ...]   (FAL_KEY is never printed)
// Raw art goes to assets/rules/pisti/art/ (committed so compose-pisti.mjs can rebuild without paying; not required by index.js,
// so not bundled). Existing files are skipped; delete one to re-roll it. compose-pisti.mjs then draws the cards and scenes.
import { writeFile, mkdir, access } from 'node:fs/promises';

export const RAW = process.env.PISTI_RAW ?? 'assets/rules/pisti/art';
const PIX = 'detailed realistic pixel art, crisp pixels, muted natural colors, not cute';

// name -> [model, prompt, extra]. Only art that needs no counting: models can't draw pips/indices reliably
// (tested on the 10 of diamonds: Ideogram drew 8 diamonds + a spade, Recraft 18 pips), so card faces are drawn in compose-pisti.mjs.
export const JOBS = {
  // jack_art v1 rejected: smeared face, dark background, figure cut off.
  jack_art: ['recraft', `Classic playing card court figure of the Jack of Spades: a young page in a black and red tunic with a gold collar, holding a sword upright, head and torso, calm face with clean features, centered, flat 2D illustration on a plain pure white background, nothing else, ${PIX}`, { image_size: 'square_hd', colors: [{ r: 255, g: 255, b: 255 }, { r: 30, g: 30, b: 30 }, { r: 170, g: 30, b: 30 }, { r: 210, g: 165, b: 65 }] }],
  back_art: ['ideogram', `Seamless ornate playing card back pattern, dark red and gold symmetrical damask lattice, flat 2D, fills the entire image edge to edge, no text, no border, ${PIX}`, { aspect_ratio: '1:1' }],
  table: ['ideogram', `Top-down flat view of a dark green felt card table surface, fine felt texture with subtle pixel noise, framed by a dark walnut wood rim along the top and bottom edges, nothing on the table, no cards, no text, ${PIX}`, { aspect_ratio: '16:9', negative_prompt: 'cards, chips, perspective, 3d, text, people' }],
};

const call = (model, prompt, extra) =>
  model === 'ideogram' ? ['fal-ai/ideogram/v2', { prompt, aspect_ratio: '2:3', style: 'design', ...extra }]
  : ['fal-ai/recraft/v3/text-to-image', { prompt, style: 'digital_illustration/pixel_art', image_size: 'portrait_4_3', ...extra }];

const main = process.argv[1]?.endsWith('gen-pisti.mjs'); // compose-pisti.mjs imports JOBS without generating anything
if (main && !process.env.FAL_KEY) throw new Error('FAL_KEY missing — run with --env-file=../.env');
const only = main ? process.argv.slice(2) : [];
if (main) await mkdir(RAW, { recursive: true });
for (const [name, [model, prompt, extra]] of main ? Object.entries(JOBS) : []) {
  if (only.length && !only.includes(name)) continue;
  const file = `${RAW}/${name}.png`;
  if (await access(file).then(() => true, () => false)) continue;
  const [endpoint, body] = call(model, prompt, extra);
  const res = await fetch(`https://fal.run/${endpoint}`, {
    method: 'POST',
    headers: { Authorization: `Key ${process.env.FAL_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status} ${await res.text()}`);
  const { images: [img] } = await res.json();
  await writeFile(file, Buffer.from(await (await fetch(img.url)).arrayBuffer()));
  console.log('fal call:', name, model);
}
