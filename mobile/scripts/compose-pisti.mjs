// Builds the Pişti rulebook images from the fal.ai art made by gen-pisti.mjs (jack portrait, card back pattern, table).
// Card faces (pips, corner indices) are drawn here, so every rank and suit is correct by construction.
// Run from mobile/ after gen-pisti.mjs:  node scripts/compose-pisti.mjs   (no fal calls; overwrites the outputs)
import { writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { JOBS, RAW } from './gen-pisti.mjs';

const OUT = 'assets/rules/pisti';
const S = 3; // cards are drawn at 120×168 and scaled up ×3 with nearest neighbour = pixel art, 360×504
const W = 120, H = 168;

const SUIT = { // 10×10 boxes
  s: 'M5 0.5C6 2.5 10 4.5 9.3 7C8.8 8.6 6.6 8.8 5.6 7.4L6.6 10L3.4 10L4.4 7.4C3.4 8.8 1.2 8.6 0.7 7C0 4.5 4 2.5 5 0.5Z',
  h: 'M5 9.5L1 5.5C-0.5 4 0 1 2.7 1C4 1 4.7 2 5 2.8C5.3 2 6 1 7.3 1C10 1 10.5 4 9 5.5Z',
  d: 'M5 0L9 5L5 10L1 5Z',
  c: 'M5 0.7A2.3 2.3 0 1 1 4.99 0.7ZM2.7 4A2.3 2.3 0 1 1 2.69 4ZM7.3 4A2.3 2.3 0 1 1 7.29 4ZM4.3 6L3.5 10L6.5 10L5.7 6Z',
};
const RED = '#B3261E', BLACK = '#1E1A18';
const color = (suit) => ('hd'.includes(suit) ? RED : BLACK);
const pip = (suit, x, y, size, flip = false) =>
  `<path d="${SUIT[suit]}" fill="${color(suit)}" transform="translate(${x} ${y}) rotate(${flip ? 180 : 0}) scale(${size / 10}) translate(-5 -5)"/>`;

// Standard pip layouts: [column, row] with column L/C/R and row 0..1 from top to bottom.
const L = 36, C = 60, R = 84, TOP = 34, BOT = 134;
const LAYOUT = {
  2: [[C, 0], [C, 1]], 3: [[C, 0], [C, 0.5], [C, 1]], 4: [[L, 0], [R, 0], [L, 1], [R, 1]],
  5: [[L, 0], [R, 0], [C, 0.5], [L, 1], [R, 1]], 6: [[L, 0], [R, 0], [L, 0.5], [R, 0.5], [L, 1], [R, 1]],
  7: [[L, 0], [R, 0], [C, 0.25], [L, 0.5], [R, 0.5], [L, 1], [R, 1]],
  8: [[L, 0], [R, 0], [C, 0.25], [L, 0.5], [R, 0.5], [C, 0.75], [L, 1], [R, 1]],
  9: [[L, 0], [R, 0], [L, 1 / 3], [R, 1 / 3], [C, 0.5], [L, 2 / 3], [R, 2 / 3], [L, 1], [R, 1]],
  10: [[L, 0], [R, 0], [C, 1 / 6], [L, 1 / 3], [R, 1 / 3], [L, 2 / 3], [R, 2 / 3], [C, 5 / 6], [L, 1], [R, 1]],
};

const outline = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="7" fill="#FBF8F0" stroke="#000" stroke-width="2"/>`;
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" shape-rendering="crispEdges">${body}</svg>`);
const pixelUp = (buf) => sharp(buf).resize(W * S, H * S, { kernel: 'nearest' }).png().toBuffer();

async function face(rank, suit) {
  const label = String(rank);
  const index = `<text x="12" y="20" font-family="Georgia, serif" font-weight="bold" font-size="${label.length > 1 ? 13 : 16}" letter-spacing="${label.length > 1 ? -1 : 0}" text-anchor="middle" fill="${color(suit)}">${label}</text>${pip(suit, 12, 29, 9)}`;
  let body = outline + index + `<g transform="rotate(180 ${W / 2} ${H / 2})">${index}</g>`;
  if (rank === 'A') body += pip(suit, C, H / 2, 46);
  else if (rank === 'J') body += `<rect x="21" y="25" width="78" height="118" fill="none" stroke="#C9A13B" stroke-width="2"/>`;
  else for (const [x, f] of LAYOUT[rank]) body += pip(suit, x, TOP + f * (BOT - TOP), 15, f > 0.5);
  let card = await pixelUp(await sharp(svg(body)).png().toBuffer());
  if (rank === 'J') { // fal.ai court art inside the gold frame; crop off the stray spades at the art's edges
    const art = await sharp(`${RAW}/jack_art.png`).extract({ left: 180, top: 0, width: 670, height: 1023 })
      .resize(76 * S, 116 * S).png().toBuffer();
    card = await sharp(card).composite([{ input: art, left: 22 * S, top: 26 * S }]).png().toBuffer();
  }
  return card;
}

async function back() {
  const pattern = await sharp(`${RAW}/back_art.png`).resize(28, 42, { fit: 'cover' }).resize(84, 126, { kernel: 'nearest' }).png().toBuffer();
  const base = await sharp(svg(`${outline}<rect x="16" y="19" width="88" height="130" fill="#5A1A22" stroke="#C9A13B" stroke-width="2"/>`)).png().toBuffer();
  return pixelUp(await sharp(base).composite([{ input: pattern, left: 18, top: 21 }]).png().toBuffer());
}

// Pixelated table background, 1000 px wide.
const TW = 1000, TH = 560;
const table = () => sharp(`${RAW}/table.png`).resize(250, 140, { fit: 'cover' }).resize(TW, TH, { kernel: 'nearest' }).png().toBuffer();

const CW = 110; // card width in scenes
const small = async (buf, w = CW) => sharp(buf).resize(w, Math.round(w * H / W)).png().toBuffer();
const place = async (buf, x, y, angle = 0) => {
  const input = angle ? await sharp(buf).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer() : buf;
  const m = await sharp(input).metadata();
  return { input, left: Math.round(x - m.width / 2), top: Math.round(y - m.height / 2) }; // x, y = centre
};
const overlay = (body) => ({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}">${body}</svg>`), left: 0, top: 0 });
const arrow = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), hx = (d, s) => x2 - 22 * Math.cos(a + s * d), hy = (d, s) => y2 - 22 * Math.sin(a + s * d);
  const head = `M${x2} ${y2}L${hx(0.5, 1)} ${hy(0.5, 1)}L${hx(0.5, -1)} ${hy(0.5, -1)}Z`;
  return `<g stroke="#000" stroke-width="12" stroke-linecap="square"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path d="${head}" stroke-linejoin="miter"/></g>`
    + `<g fill="#F0D27A" stroke="#F0D27A" stroke-width="5"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path d="${head}"/></g>`;
};
const banner = (text, x, y) => `<g font-family="Georgia, serif" font-weight="bold" font-size="40" text-anchor="middle">
  <text x="${x + 4}" y="${y + 4}" fill="#000">${text}</text><text x="${x}" y="${y}" fill="#F0D27A" stroke="#000" stroke-width="1.5">${text}</text></g>`;
const scene = async (layers) => sharp(await table()).composite(layers).webp({ quality: 85 }).toBuffer();

const cards = {};
const c = async (code) => (cards[code] ??= await small(code === 'back' ? await back() : await face(...parse(code))));
const parse = (code) => { const r = code.slice(0, -1); return [/^\d+$/.test(r) ? Number(r) : r, code.slice(-1)]; };

await mkdir(OUT, { recursive: true });
const out = {};
const card = async (rank, suit) => (await sharp(await face(rank, suit)).webp({ quality: 85 }).toBuffer());

out.card_jack = await card('J', 's');
out.card_2_clubs = await card(2, 'c');
out.card_10_diamonds = await card(10, 'd');
out.card_ace = await card('A', 's');
out.card_back = await sharp(await back()).webp({ quality: 85 }).toBuffer();

// A fan of 13 cards (one per rank of the suits mixed), on a transparent background.
{
  const codes = ['2c', '3h', '4s', '5d', '6c', '7h', '8s', '9d', '10d', 'Jc', 'Js', 'Ah', 'As'];
  const big = await Promise.all(codes.map(async (k) => small(await face(...parse(k)), 200)));
  const layers = [];
  for (let i = 0; i < codes.length; i++) {
    const ang = -60 + i * 10, rad = (ang * Math.PI) / 180;
    layers.push(await place(big[i], 500 + 330 * Math.sin(rad), 520 - 330 * Math.cos(rad), ang));
  }
  out.deck_fan = await sharp({ create: { width: 1000, height: 640, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(layers).webp({ quality: 85 }).toBuffer();
}

// Dealer setup: 4 cards each (opponent face down at the top, you face up at the bottom), 4 on the table (top one up), stock on the left.
out.ex_deal = await scene([
  ...(await Promise.all([0, 1, 2, 3].map(async (i) => place(await c('back'), 380 + i * 80, 112)))),
  await place(await c('back'), 470, 280, -8), await place(await c('back'), 490, 280, 4), await place(await c('back'), 510, 280, -3),
  await place(await c('8c'), 540, 280, 6),
  await place(await c('back'), 130, 280), await place(await c('back'), 136, 274), await place(await c('back'), 142, 268),
  ...(await Promise.all(['5s', '9d', 'Ah', '3c'].map(async (k, i) => place(await c(k), 380 + i * 80, 448)))),
]);

// Capture: the pile's top card is 7♦, a 7♠ is played on it and takes the pile.
out.ex_capture = await scene([
  await place(await c('4h'), 440, 230, -12), await place(await c('9c'), 470, 235, 8), await place(await c('7d'), 500, 230, -3),
  await place(await c('7s'), 680, 400, 8),
  overlay(arrow(640, 340, 560, 270)),
]);

// Pişti: a single card on the table, the next player matches it.
out.ex_pisti = await scene([
  await place(await c('5h'), 480, 250, -4),
  await place(await c('5c'), 700, 400, 10),
  overlay(arrow(650, 340, 545, 285) + banner('PİŞTİ!', 480, 90)),
]);

// Jack captures the whole pile, whatever its top card.
out.ex_jack_capture = await scene([
  await place(await c('2h'), 400, 240, -14), await place(await c('10c'), 440, 235, 6), await place(await c('6d'), 480, 245, -6),
  await place(await c('Ac'), 520, 235, 9), await place(await c('9s'), 560, 240, -2),
  await place(await c('Js'), 760, 410, 8),
  overlay(arrow(715, 350, 620, 280)),
]);

// Jack on a single jack: double pişti.
out.ex_jack_pisti = await scene([
  await place(await c('Jd'), 480, 250, -4),
  await place(await c('Js'), 700, 400, 10),
  overlay(arrow(650, 340, 545, 285) + banner('DOUBLE PİŞTİ!', 480, 90)),
]);

// Scoring: a captured pile, with its point cards spread out (aces, jacks, 2♣, 10♦).
out.ex_scoring = await scene([
  await place(await c('back'), 140, 290), await place(await c('back'), 146, 284), await place(await c('back'), 152, 278), await place(await c('back'), 158, 272),
  ...(await Promise.all(['As', 'Ah', 'Jc', 'Jd', '2c', '10d'].map(async (k, i) => place(await c(k), 320 + i * 105, 280, (i - 2.5) * 3)))),
  overlay(arrow(218, 280, 255, 280)),
]);

for (const [key, buf] of Object.entries(out)) await writeFile(`${OUT}/${key}.webp`, buf);

const WHAT = {
  deck_fan: 'A fanned standard 52-card deck (13 cards shown)', card_jack: 'Jack of spades', card_2_clubs: 'Two of clubs',
  card_10_diamonds: 'Ten of diamonds', card_ace: 'Ace of spades', card_back: 'Card back',
  ex_deal: 'Deal: 4 cards to each of 2 players, 4 on the table with the top one face up, the stock beside',
  ex_capture: 'A 7 played on a pile topped by a 7 captures the pile',
  ex_pisti: 'The pile is a single 5 and the next player plays a 5: pişti',
  ex_jack_capture: 'A jack takes the whole pile', ex_jack_pisti: 'A jack played on a single jack: double pişti',
  ex_scoring: 'A captured pile and its point cards (aces, jacks, 2 of clubs, 10 of diamonds)',
};
const art = (k) => (k === 'card_back' ? ['back_art'] : k === 'card_jack' ? ['jack_art'] : k.startsWith('ex_') ? ['table', 'back_art', 'jack_art'] : k === 'deck_fan' ? ['jack_art'] : []);
const manifest = Object.keys(out).map((key) => {
  const used = art(key);
  return { key, file: `${key}.webp`, what: WHAT[key], model: used.length ? used.map((j) => JOBS[j][0] === 'recraft' ? 'fal-ai/recraft/v3' : 'fal-ai/ideogram/v2').join(' + ') + ' (art) + drawn card faces' : 'drawn card face (no model)', prompt: used.map((j) => `${j}: ${JOBS[j][1]}`).join(' | ') || null };
});
await writeFile(`${OUT}/manifest.json`, JSON.stringify(manifest, null, 1) + '\n');
await writeFile(`${OUT}/index.js`, `// Generated by scripts/compose-pisti.mjs. Pişti rulebook art (fal.ai art + card faces drawn in code).\nexport const PISTI_IMG = {\n${Object.keys(out).map((k) => `  ${k}: require('./${k}.webp'),`).join('\n')}\n};\n`);
console.log('wrote', Object.keys(out).length, 'images');
