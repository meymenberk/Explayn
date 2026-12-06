// Sharpens the low-resolution Catan rulebook crops with a faithful fal.ai upscaler (no generative detail):
// the PDF is a ~150 dpi scan, so small cards, tokens and example figures look soft on a 3x phone screen.
// Run from mobile/:  node --env-file=../.env scripts/upscale-rules.mjs        (FAL_KEY is never printed)
// Test mode, writes only to <dir>, repo untouched:  ... upscale-rules.mjs --test <dir> --model esrgan|aura key1 key2
// Files marked `upscaled: true` in manifest.json are skipped, so a re-run only pays for what's left.
// Raw fal outputs are cached in $TMPDIR/explayn-upscale/<model>/ (outside the repo) and reused.
import { mkdir, readFile, writeFile, access, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

if (!process.env.FAL_KEY) throw new Error('FAL_KEY missing — run with --env-file=../.env');

const DIR = 'assets/rules/catan';
const MAX_W = 1200;
// Crops the app shows wider than 1/3 of their pixel width (Blocks.js), plus the pieces and number tokens.
// Hexes are not shown anywhere yet, so they are not upscaled (yet).
const TARGETS = [
  'dev_vp', 'dev_monopoly', 'dev_road_building', 'dev_invention', 'dev_knight', 'dev_back',
  'piece_road', 'piece_settlement', 'piece_city', 'piece_robber', 'number_tokens',
  'ex_production', 'ex_hand_limit', 'ex_robber', 'ex_trade_players', 'ex_bank_trade', 'ex_harbor_3_1',
  'ex_harbor_2_1', 'ex_edge_intersection', 'ex_city_upgrade', 'ex_token_order',
];
// Chosen after comparing on dev_knight + number_tokens: Real-ESRGAN x2plus is the gentlest (sharp art, exact numbers).
// Rejected: AuraSR (blocky staircase artefacts), Real-ESRGAN x4plus (also on native-res input): over-sharpened, more invented strokes.
const MODELS = {
  esrgan2: ['fal-ai/esrgan', (url) => ({ image_url: url, scale: 2, model: 'RealESRGAN_x2plus', output_format: 'png' })],
};
// Card body text (~4 px glyphs in the scan) is too small for any upscaler: it would invent strokes.
// These boxes (fractions of the card) keep the original pixels, only resized, so the text stays exactly as printed.
const CARD_TEXT = [0.13, 0.6, 0.87, 0.93];
const KEEP_ORIGINAL = { dev_knight: CARD_TEXT, dev_monopoly: CARD_TEXT, dev_road_building: CARD_TEXT, dev_invention: CARD_TEXT };

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1]; };
const testDir = opt('--test');
const model = opt('--model') ?? 'esrgan2';
const keys = args.length ? args : TARGETS;
const exists = (f) => access(f).then(() => true, () => false);

async function upscaleRaw(key, file) {
  const cache = `${tmpdir()}/explayn-upscale/${model}/${key}.png`;
  if (await exists(cache)) return readFile(cache);
  const [endpoint, body] = MODELS[model];
  const png = await sharp(file).removeAlpha().png().toBuffer(); // RGB only; alpha is re-applied afterwards
  const res = await fetch(`https://fal.run/${endpoint}`, {
    method: 'POST',
    headers: { Authorization: `Key ${process.env.FAL_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body(`data:image/png;base64,${png.toString('base64')}`)),
  });
  if (!res.ok) throw new Error(`${key}: HTTP ${res.status} ${await res.text()}`);
  const { image } = await res.json();
  const out = Buffer.from(await (await fetch(image.url)).arrayBuffer());
  await mkdir(`${tmpdir()}/explayn-upscale/${model}`, { recursive: true });
  await writeFile(cache, out);
  console.log('fal call:', key);
  return out;
}

// 2x the crop's width (= 4x the scan's native resolution), capped; keep the crop's own alpha mask.
async function finish(key, file, raw) {
  const meta = await sharp(file).metadata();
  const w = Math.min(MAX_W, meta.width * 2), h = Math.round(meta.height * w / meta.width);
  let rgb = await sharp(raw).removeAlpha().resize(w, h, { kernel: 'lanczos3' }).png().toBuffer();
  const box = KEEP_ORIGINAL[key];
  if (box) { // paste the plainly resized original over the box, with a soft 4 px edge
    const [x0, y0, x1, y1] = [box[0] * w, box[1] * h, box[2] * w, box[3] * h].map(Math.round);
    const mask = await sharp(Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#fff"/></svg>`))
      .blur(4).extractChannel(0).raw().toBuffer();
    const plain = await sharp(file).removeAlpha().resize(w, h, { kernel: 'lanczos3' }).png().toBuffer(); // separate pipeline: removeAlpha would drop a joined channel
    const orig = await sharp(plain).joinChannel(mask, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
    rgb = await sharp(rgb).composite([{ input: orig }]).png().toBuffer();
  }
  let img = sharp(rgb);
  if (meta.hasAlpha) img = img.joinChannel(await sharp(file).extractChannel('alpha').resize(w, h).toBuffer());
  return { buf: await img.webp({ quality: 85 }).toBuffer(), w, h };
}

const manifest = JSON.parse(await readFile(`${DIR}/manifest.json`, 'utf8'));
if (testDir) await mkdir(testDir, { recursive: true });
for (const key of keys) {
  const entry = manifest.find((m) => m.key === key);
  if (!entry) throw new Error(`unknown key ${key}`);
  if (entry.upscaled && !testDir) continue;
  const file = `${DIR}/${entry.file}`;
  const { buf, w, h } = await finish(key, file, await upscaleRaw(key, file));
  if (testDir) { await writeFile(`${testDir}/${key}.${model}.webp`, buf); continue; }
  const keep = `${tmpdir()}/explayn-upscale/originals`; // originals stay out of the repo, for comparison
  await mkdir(keep, { recursive: true });
  if (!(await exists(`${keep}/${entry.file}`))) await copyFile(file, `${keep}/${entry.file}`);
  await writeFile(file, buf);
  Object.assign(entry, { size: [w, h], upscaled: true });
  await writeFile(`${DIR}/manifest.json`, JSON.stringify(manifest, null, 1));
  console.log('upscaled', key, `${w}x${h}`);
}
