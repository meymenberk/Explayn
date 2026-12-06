// Generates every menu image with fal.ai: game emblems, box spines, QR icon, chat icon and the app logo.
// Run: node --env-file=../.env scripts/gen-images.mjs   (FAL_KEY must be set; it is never printed)
// Existing files are skipped so a re-run only pays for what's missing; delete a file to regenerate it.
import { writeFile, mkdir, access } from 'node:fs/promises';

if (!process.env.FAL_KEY) throw new Error('FAL_KEY missing — run with --env-file pointing at the project .env');

const EMBLEM = 'detailed 16-bit pixel art, realistic proportions, muted natural colors, crisp pixels, single centered object, plain dark brown background, no text';
const SPINE = (title, look) =>
  `Flat front view of a board game box spine filling the entire image edge to edge, long horizontal label strip, the only text is the title "${title}" in large bold letters centered, ${look}, no background, no other text`;
// Ideogram renders exactly 3:1, matching the 3:1 spines on the shelf, so nothing important gets cropped.
const SPINE3 = (title, look) =>
  `Flat 2D pixel art graphic label, perfectly straight-on orthographic view, no perspective, no 3D, the rectangle fills 100% of the image edge to edge with no background visible, ornate pixel frame border along the edges like a vintage board game box, ${look}, the only text is the title "${title}" in large chunky letters in a central panel, no other text`;
const SCENE = 'seen from a three-quarter angle above the table, wide scene, detailed 16-bit pixel art, realistic proportions, muted natural colors, warm lamp light, dark brown wood table, crisp pixels, no text, no letters, no logos';
const FLAT = { negative_prompt: '3d box, perspective, isometric, shadow, background, white background, depth' };

// name -> [model, prompt, size]. flux = square emblems, recraft = anything with lettering.
const jobs = {
  // square emblems (detail view)
  catan: ['flux', `a hexagonal island tile with wheat field, forest and small wooden settlement, ${EMBLEM}`],
  pisti: ['flux', `a fanned hand of classic playing cards, jack of clubs in front, ${EMBLEM}`],
  chess: ['flux', `a carved wooden chess knight piece, ${EMBLEM}`],
  monopoly: ['flux', `a small green house and a red hotel game piece next to two dice, ${EMBLEM}`],
  uno: ['flux', `a stack of colorful red, yellow, green and blue number playing cards, ${EMBLEM}`],
  risk: ['flux', `an old parchment world map with small army figures, ${EMBLEM}`],
  ticket: ['flux', `a vintage steam train on railway tracks, ${EMBLEM}`],
  okey: ['flux', `a wooden okey rack holding colorful numbered tiles in red, yellow, blue and black, ${EMBLEM}`],
  tavla: ['flux', `an open wooden backgammon board with inlaid triangles and white and dark checkers, ${EMBLEM}`],
  // box spines (shelf), drawn horizontally; the app rotates them upright.
  // Looks follow the real boxes (Catan: sunny island + golden title, TtR: 1910s green train, UNO: yellow title in red oval).
  'spine-catan': ['recraft', SPINE('CATAN', 'sunny island landscape of rolling green hills, wheat fields and sheep under a warm orange sunrise sky, title in bold golden yellow letters with a dark red outline')],
  'spine-pisti': ['ideogram', SPINE3('Pişti', 'the title is the Turkish word Pişti written in mixed case exactly as P-i-ş-t-i with a capital P and lowercase i ş t i, deep green card-table felt background, cream panel, small spade heart diamond club suit symbols beside the title, gold frame'), FLAT],
  'spine-chess': ['recraft', SPINE('CHESS', 'black lacquer and ivory, small knight emblem on the left')],
  'spine-monopoly': ['recraft', SPINE('MONOPOLY', 'cream white with a red title band, small house emblem on the left')],
  'spine-uno': ['ideogram', 'Flat 2D pixel art graphic label, perfectly straight-on orthographic view, no perspective, no 3D, the rectangle fills 100% of the image edge to edge with no background visible, solid bright red box with a thin black pixel border along the edges, the only text is the title "UNO" in chunky yellow letters inside a red oval with a black outline, centered, no other text', FLAT],
  'spine-risk': ['recraft', SPINE('RISK', 'navy blue and antique gold, small cannon emblem on the left')],
  'spine-ticket': ['ideogram', SPINE3('TICKET TO RIDE', 'one single cream panel holding the three words TICKET TO RIDE in red slab serif letters on one line, small dark green steam locomotive drawing at the left end, deep blue frame with brass rivets'), FLAT],
  'spine-okey': ['recraft', SPINE('OKEY', 'polished wood with a row of cream tiles showing red, yellow, blue and black numbers, title in bold cream letters')],
  'spine-tavla': ['recraft', SPINE('TAVLA', 'dark walnut wood with mother-of-pearl inlay pattern, title in gold letters')],
  // Short game pages (games without a rulebook): one wide scene of the game being played, shown under the overview.
  'scene-chess': ['recraft', `two players at a wooden table in a chess game in progress, carved wooden pieces on a checkered board, one hand about to move a knight, ${SCENE}`],
  'scene-monopoly': ['recraft', `top-down view of a property trading board game on a dark wooden table: a square board with colored property strips around the edges, a few small green houses and red hotels, neat stacks of colorful play money, two white dice and small metal tokens, ${SCENE}`],
  'scene-uno': ['recraft', `top-down view of a card game on a dark wooden table: a hand fanning red, yellow, green and blue number cards in the foreground, a face-down draw pile and a face-up discard pile in the center, ${SCENE}`],
  'scene-risk': ['recraft', `top-down view of a world conquest strategy board game on a dark wooden table: a colorful world map board with many small red, blue and green army figures, two red dice, hands moving a figure, ${SCENE}`],
  'scene-ticket': ['recraft', `players around a wooden table with a railway board game, a map board with small colored plastic train cars along routes, train cards fanned in hands, ${SCENE}`],
  'scene-okey': ['recraft', `four players at a table playing okey, each with a wooden rack of colorful numbered tiles in red, yellow, blue and black, a pile of tiles in the middle, a small glass of tea, ${SCENE}`],
  'scene-tavla': ['recraft', `two players at a wooden table playing backgammon, an open board with white and dark checkers on inlaid triangles, two dice, a hand moving a checker, ${SCENE}`],
  // UI art
  qr: ['recraft', 'Pixel art icon of a smartphone scanning a QR code with a green scan beam, crisp pixels, dark brown background, no text', { image_size: 'square_hd' }],
  bot: ['recraft', 'Pixel art portrait of a wise old game master with a beard holding an open rulebook, warm candle light, crisp pixels, dark brown background, no text', { image_size: 'square_hd' }],
  logo: ['recraft', 'Pixel art video game title logo, the only text is "EXPLAYN" in large chunky gold and wood letters with a dark outline, a small board game meeple beside the text, dark brown background, no other text',
    { colors: [{ r: 42, g: 28, b: 20 }, { r: 107, g: 67, b: 41 }, { r: 217, g: 164, b: 65 }, { r: 240, g: 226, b: 196 }] }],
  // Game page (rulebook look). parchment sits under every rulebook page.
  parchment: ['flux', 'seamless texture of old aged parchment paper, flat top-down scan, warm cream and light tan tones, subtle fibers and faint stains, even lighting, no edges, no text, no objects'],
  // Header + rails: one carved-walnut look.
  wood: ['ideogram', 'Pixel art texture of dark walnut wood planks, several long horizontal planks stacked top to bottom, detailed wood grain, a few small dark knots, thin dark seams between planks, worn lighter scratches on the plank edges, warm brown tones only, flat straight-on view, the wood fills the entire image edge to edge, no text', { negative_prompt: 'purple, blue, metal, nails, straps, frame, border, perspective, 3d, shadow, background, text' }],
  'title-catan': ['ideogram', 'Pixel art of the word "CATAN" deeply carved into a dark walnut wooden plank, letters recessed and dark inside with a light beveled edge catching light from the top left, visible wood grain and small knots, flat straight-on front view, the plank fills the entire image edge to edge, the only text is CATAN, no other text', FLAT],
  // Turkish İ/Ş are hard for Ideogram: capital PİŞTİ came out with a $-like Ş or breve marks; mixed case spelled out works (it rendered all lowercase "pişti").
  'title-pisti': ['ideogram', 'Pixel art of the Turkish word Pişti deeply carved into a dark walnut wooden plank, the word is written in mixed case exactly as P-i-ş-t-i with a capital P and lowercase i ş t i, the ş is a plain lowercase s with a small cedilla hook under it and no vertical line through it, letters recessed and dark inside with a light beveled edge catching light from the top left, visible wood grain, flat straight-on front view, the plank fills the entire image edge to edge, the only text is Pişti, no other text', FLAT],
};

const call = (model, prompt, extra) =>
  model === 'flux' ? ['fal-ai/flux/schnell', { prompt, image_size: 'square', num_images: 1 }]
  : model === 'ideogram' ? ['fal-ai/ideogram/v2', { prompt, aspect_ratio: '3:1', style: 'design', ...extra }]
  : ['fal-ai/recraft/v3/text-to-image', { prompt, style: 'digital_illustration/pixel_art', image_size: { width: 2048, height: 1024 }, ...extra }];
const EXT = { flux: 'jpg', recraft: 'webp', ideogram: 'png' };

await mkdir('assets/images', { recursive: true });
for (const [name, [model, prompt, extra]] of Object.entries(jobs)) {
  const file = `assets/images/${name}.${EXT[model]}`;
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
  console.log('saved', file);
}
