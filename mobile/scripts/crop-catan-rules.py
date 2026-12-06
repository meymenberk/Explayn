# Cuts the Catan rulebook visuals out of assets/rules/catan/Catan.pdf into webp files,
# and writes manifest.json + index.js next to them.
# Needs pymupdf, pillow, numpy (use a throwaway venv, not the repo):
#   python3 -m venv /tmp/v && /tmp/v/bin/pip install pymupdf pillow numpy
#   /tmp/v/bin/python scripts/crop-catan-rules.py          (run from mobile/)
# Boxes are in 300 dpi page pixels (page = 2552 x 3378). After changing a box, look at the result.
import json
import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFilter

DIR = 'assets/rules/catan'
MAX_W, PAD = 1200, 14

# key, page, (x0, y0, x1, y1), tr, en  [, options]
# options: hexmask=True cuts a hex tile's rectangle corners; cutout=True makes the page background transparent.
CARD_X = [(175, 405), (475, 700), (770, 1000), (1070, 1300), (1370, 1605), (1715, 1945)]
HEX_X = [(132, 349), (354, 526), (518, 690), (682, 852), (842, 1014), (1002, 1172)]  # from frame band to frame band (bands at ~360, 522, 686, 846, 1008)
# Robber outline traced by hand in its box coords: grey like its shadow, so colour alone cuts its pale highlights.
ROBBER = [(108, 19), (118, 22), (128, 28), (132, 40), (130, 55), (135, 72), (145, 80), (152, 90), (160, 105), (166, 112),
          (172, 111), (178, 104), (190, 101), (199, 106), (200, 118), (196, 128), (192, 140), (191, 160), (198, 172),
          (200, 180), (196, 190), (188, 200), (186, 215), (183, 226), (180, 237), (178, 248), (170, 252), (140, 252),
          (100, 251), (60, 253), (46, 252), (41, 246), (40, 232), (33, 220), (28, 190), (24, 150), (28, 135), (32, 120),
          (38, 103), (46, 98), (48, 85), (50, 70), (54, 58), (66, 51), (78, 54), (88, 64), (92, 48), (93, 30), (100, 21)]
ITEMS = [
    # resource cards (p3)
    *[(k, 3, (x0, 2810, x1, 3130), tr, en) for (k, tr, en), (x0, x1) in zip([
        ('res_brick', 'Tuğla kaynak kartı', 'Brick resource card'),
        ('res_lumber', 'Odun kaynak kartı', 'Lumber (wood) resource card'),
        ('res_wool', 'Yün kaynak kartı', 'Wool resource card'),
        ('res_grain', 'Buğday kaynak kartı', 'Grain resource card'),
        ('res_ore', 'Demir kaynak kartı', 'Ore resource card'),
        ('res_back', 'Kaynak kartı arkası', 'Resource card back')], CARD_X)],
    # development cards (p3)
    *[(k, 3, (x0, 2340, x1, 2660), tr, en) for (k, tr, en), (x0, x1) in zip([
        ('dev_vp', 'Zafer Puanı gelişim kartı', 'Victory Point development card'),
        ('dev_monopoly', 'Monopol gelişim kartı', 'Monopoly development card'),
        ('dev_road_building', 'Yol Yapımı gelişim kartı', 'Road Building development card'),
        ('dev_invention', 'İcat gelişim kartı', 'Invention (Year of Plenty) development card'),
        ('dev_knight', 'Şövalye gelişim kartı', 'Knight development card'),
        ('dev_back', 'Gelişim kartı arkası', 'Development card back')], CARD_X)],
    # terrain hexes (p3)
    *[(k, 3, (x0, 1124, x1, 1408), tr, en, {'hexmask': True}) for (k, tr, en), (x0, x1) in zip([
        ('hex_hills', 'Taş Ocağı arazisi (Tuğla üretir)', 'Hills hex (produces brick)'),
        ('hex_forest', 'Orman arazisi (Odun üretir)', 'Forest hex (produces lumber)'),
        ('hex_pasture', 'Mera arazisi (Yün üretir)', 'Pasture hex (produces wool)'),
        ('hex_fields', 'Tarla arazisi (Buğday üretir)', 'Fields hex (produces grain)'),
        ('hex_mountains', 'Dağ arazisi (Demir üretir)', 'Mountains hex (produces ore)'),
        ('hex_desert', 'Çöl (kaynak üretmez)', 'Desert hex (produces nothing)')], HEX_X)],
    ('number_tokens', 3, (480, 1525, 1845, 1705), '18 sayı pulu ve adetleri (2–12, 7 yok)', 'The 18 number tokens with counts (2–12, no 7)'),
    ('piece_road', 3, (1890, 1290, 2150, 1420), 'Yol figürü', 'Road piece', {'cutout': True, 'sat_max': 0.2}),
    ('piece_settlement', 3, (1870, 950, 2160, 1135), 'Köy figürü', 'Settlement piece', {'cutout': True, 'sat_max': 0.2}),
    ('piece_city', 3, (1890, 560, 2140, 800), 'Şehir figürü', 'City piece', {'cutout': True, 'sat_max': 0.2}),
    ('piece_robber', 3, (1880, 1505, 2110, 1790), 'Hırsız figürü', 'Robber piece', {'cutout': True, 'tint_max': 0.03, 'poly': ROBBER}),
    ('piece_dice', 3, (2150, 1560, 2450, 1730), 'İki zar', 'The two dice', {'cutout': True, 'sat_max': 0.2}),
    ('frame_pieces', 3, (120, 520, 1215, 1045), '6 kıyı parçası (limanlar üstüne basılı)', 'The 6 frame/sea pieces (harbors are printed on them)'),
    ('cost_card', 3, (215, 1810, 600, 2215), 'Yapı Maliyeti Kartı', 'Building cost card'),
    ('special_longest_road', 3, (780, 1815, 1125, 2205), 'En Uzun Yol özel puan kartı (2 ZP)', 'Longest Road special card (2 VP)'),
    ('special_largest_army', 3, (1160, 1815, 1505, 2205), 'En Güçlü Ordu özel puan kartı (2 ZP)', 'Largest Army special card (2 VP)'),
    ('ex_terrain_resources', 4, (225, 1150, 880, 2270), 'Araziler ve ürettikleri kaynaklar', 'Each terrain and the resource it produces'),
    ('ex_production', 6, (1510, 2230, 2405, 2810), 'Örnek: kaynak üretimi (zar 4 ve 8)', 'Example: resource production (rolls 4 and 8)'),
    ('ex_hand_limit', 7, (1510, 535, 2405, 890), '7 atılınca 7’den fazla kartı olan yarısını geri verir', 'On a 7, players with more than 7 cards return half'),
    ('ex_robber', 7, (1480, 950, 2375, 1475), 'Örnek: hırsızı taşıma ve kart çalma', 'Example: moving the robber and stealing a card'),
    ('ex_trade_players', 7, (1700, 2560, 2220, 2958), 'Örnek: oyuncular arası ticaret', 'Example: trading with other players'),
    ('ex_bank_trade', 8, (1555, 310, 2360, 545), 'Kasa ile ticaret: 4 aynı kart = 1 kart', 'Bank trade: 4 of a kind for 1 card'),
    ('harbor_3_1', 8, (1680, 660, 2232, 972), '3:1 limanı', '3:1 harbor'),
    ('harbor_2_1', 8, (1680, 1278, 2232, 1580), '2:1 limanı (odun)', '2:1 harbor (lumber)'),
    ('ex_harbor_3_1', 8, (1675, 655, 2420, 1190), '3:1 liman ticareti: 3 aynı kart = 1 kart', '3:1 harbor trade: 3 of a kind for 1 card'),
    ('ex_harbor_2_1', 8, (1675, 1270, 2420, 1805), '2:1 liman ticareti: 2 odun = 1 kart (örnekte demir)', '2:1 harbor trade: 2 lumber for 1 card (ore in the example)'),
    ('cost_road', 8, (1630, 2410, 2285, 2615), 'Yol maliyeti: Tuğla + Odun', 'Road cost: brick + lumber'),
    ('ex_edge_intersection', 8, (1570, 2680, 2375, 3200), 'Kenar ve kesişim noktası', 'Edge and intersection'),
    ('ex_road_placement', 9, (1480, 325, 2390, 815), 'Örnek: yol nereye yapılabilir', 'Example: where a road may be built'),
    ('ex_longest_road', 9, (1480, 1090, 2390, 1520), 'Örnek: En Uzun Yol hesaplama', 'Example: counting the Longest Road'),
    ('cost_settlement', 9, (1480, 2005, 2375, 2210), 'Köy maliyeti: Tuğla + Odun + Yün + Buğday', 'Settlement cost: brick + lumber + wool + grain'),
    ('ex_distance_rule', 9, (1480, 2250, 2390, 2620), 'Örnek: asgari uzaklık kuralı', 'Example: the distance rule'),
    ('cost_city', 10, (1510, 295, 2405, 515), 'Şehir maliyeti: 2 Buğday + 3 Demir', 'City cost: 2 grain + 3 ore'),
    ('ex_city_upgrade', 10, (1525, 580, 2405, 1190), 'Köyü şehre yükseltme', 'Upgrading a settlement to a city'),
    ('cost_dev', 10, (1555, 1285, 2405, 1505), 'Gelişim kartı maliyeti: Yün + Buğday + Demir', 'Development card cost: wool + grain + ore'),
    ('ex_final_board', 11, (160, 1525, 1775, 2930), 'Örnek: oyun sonu haritası', 'Example: board at the end of a game'),
    ('ex_final_scores', 11, (1790, 1525, 2360, 3170), 'Örnek: oyun sonu puan tablosu', 'Example: final score table'),
    ('ex_variable_setup', 12, (1600, 550, 2255, 1130), 'Değişken kurulum: boş harita', 'Variable setup: empty board layout'),
    ('ex_token_order', 12, (1600, 1165, 2255, 1745), 'Değişken kurulum: sayı pullarının diziliş sırası', 'Variable setup: number token placement order'),
]

doc = pymupdf.open(f'{DIR}/Catan.pdf')
pages = {}
def page(n):
    if n not in pages:
        pix = doc[n - 1].get_pixmap(dpi=300)
        pages[n] = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    return pages[n]

def trim(im):
    a = np.asarray(im).astype(int)
    bg = a[2, 2]
    ys, xs = np.nonzero(np.abs(a - bg).sum(2) > 45)
    if not len(xs): return im
    return im.crop((max(xs.min() - PAD, 0), max(ys.min() - PAD, 0), min(xs.max() + PAD, im.width), min(ys.max() + PAD, im.height)))

def hexmask(im):
    # pointy-top tile, vertices measured on page 3 (box y 1124-1408): top 1133, sides 1183-1342, bottom 1398.
    # Blank everything outside it (inset 4 px) so no neighbouring tile shows.
    w, h = im.size; i = 4
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).polygon([(w / 2, 9 + i), (w - i, 59 + i), (w - i, 218 - i), (w / 2, 274 - i), (i, 218 - i), (i, 59 + i)], fill=255)
    out = im.convert('RGBA'); out.putalpha(m); return out

def blur(x, r):
    # box blur of a 2D float array (radius r), via cumulative sums
    k = 2 * r + 1; p = np.pad(x, r, mode='edge')
    c = p.cumsum(0); c = np.vstack([c[k - 1:k], c[k:] - c[:-k]])
    c = c.cumsum(1); c = np.hstack([c[:, k - 1:k], c[:, k:] - c[:, :-k]])
    return c / (k * k)

def border_reach(soft):
    # pixels of `soft` connected to the image border (grown by repeated dilation)
    reach = np.zeros_like(soft); reach[0] = reach[-1] = True; reach[:, 0] = reach[:, -1] = True; reach &= soft
    while True:
        g = reach.copy()
        g[1:] |= reach[:-1]; g[:-1] |= reach[1:]; g[:, 1:] |= reach[:, :-1]; g[:, :-1] |= reach[:, 1:]
        g &= soft
        if (g == reach).all(): return reach
        reach = g

def drop_specks(fg, keep=0.02):
    # keep only connected blobs of at least `keep` x the largest blob (JPEG noise leaves tiny islands)
    lab = np.zeros(fg.shape, int); sizes = [0]; h, w = fg.shape
    for y0, x0 in zip(*np.nonzero(fg)):
        if lab[y0, x0]: continue
        n = len(sizes); lab[y0, x0] = n; stack = [(y0, x0)]; c = 0
        while stack:
            y, x = stack.pop(); c += 1
            for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= yy < h and 0 <= xx < w and fg[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n; stack.append((yy, xx))
        sizes.append(c)
    sizes = np.array(sizes); return (sizes >= keep * sizes.max())[lab] & fg

def cutout(im, sat_max=None, tint_max=0.06, dist_max=25, poly=None):
    # Make the page background transparent, drop shadows included, with no cream halo.
    # Paper and its shadows share one cream tint (only brightness differs); the pieces don't (red, grey, yellow).
    # The scan is JPEG-noisy, so tint and colour distance are smoothed before deciding.
    # Grey robber: only background connected to the crop border goes (its light parts stay).
    # Coloured pieces (sat_max): every low-saturation pixel goes too, i.e. grey shadows and enclosed gaps.
    # The mask is cleaned, pulled in 1 px (drops the cream fringe), then feathered.
    a = np.asarray(im.convert('RGB')).astype(float)
    bg = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), 0)
    tint = lambda c: np.stack([(c[..., 0] - c[..., 1]), (c[..., 1] - c[..., 2])], -1) / np.maximum(c[..., :1], 1)
    t = blur(np.sqrt(((tint(a) - tint(bg)) ** 2).sum(-1)), 2)
    d = blur(np.sqrt(((a - bg) ** 2).sum(-1)), 1)
    soft = (t < tint_max) | (d < dist_max)
    if sat_max:
        gone = soft | (blur((a.max(-1) - a.min(-1)) / np.maximum(a.max(-1), 1), 1) < sat_max)
    elif poly:  # keep only what is inside the traced outline and not cream
        inside = Image.new('L', im.size, 0); ImageDraw.Draw(inside).polygon(poly, fill=255)
        inside = np.asarray(inside) > 0
        gone = (t < tint_max) | ~inside
    else:
        gone = border_reach(soft)
    m = Image.fromarray(((~gone) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(7 if sat_max else 5))
    m = Image.fromarray(drop_specks(np.asarray(m) > 127).astype(np.uint8) * 255)
    m = m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = im.convert('RGBA'); out.putalpha(m); return out

def setup_map():
    # beginner map spans pages 4 (right half) and 5 (left half); page 5's column 0 = page 4's column 2482 (measured)
    a, b = page(4).crop((900, 330, 2482, 3125)), page(5).crop((0, 330, 1640, 3125))
    im = Image.new('RGB', (a.width + b.width, a.height)); im.paste(a, (0, 0)); im.paste(b, (a.width, 0))
    w, h = im.size; cy = 1740 - 330
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).polygon([(0, cy), (795, 0), (w - 845, 0), (w, cy), (w - 845, h), (795, h)], fill=255)
    out = im.convert('RGBA'); out.putalpha(m); return out

def save(key, im):
    if im.width > MAX_W: im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    im.save(f'{DIR}/{key}.webp', 'WEBP', quality=85)
    return im.size

manifest = []
for it in ITEMS:
    key, pg, box, tr, en = it[:5]; opt = it[5] if len(it) > 5 else {}
    im = page(pg).crop(box)
    if opt.get('poly'): im = cutout(im, tint_max=opt['tint_max'], poly=opt['poly']); im = im.crop(im.getbbox())
    else:
        im = hexmask(im) if opt.get('hexmask') else trim(im)
        if opt.get('cutout'): im = cutout(im, sat_max=opt.get('sat_max'))
    w, h = save(key, im)
    manifest.append({'key': key, 'file': f'{key}.webp', 'what': {'tr': tr, 'en': en}, 'page': pg, 'size': [w, h]})
w, h = save('ex_setup_map', setup_map())
manifest.insert(next(i for i, m in enumerate(manifest) if m['key'] == 'ex_production'),
                {'key': 'ex_setup_map', 'file': 'ex_setup_map.webp', 'what': {'tr': 'İlk oyun için başlangıç haritası (etiketli)', 'en': 'Beginner setup map, labelled (pages 4–5)'}, 'page': 4, 'size': [w, h]})

assert len({m['key'] for m in manifest}) == len(manifest), 'duplicate key'
with open(f'{DIR}/manifest.json', 'w') as f: json.dump(manifest, f, ensure_ascii=False, indent=1)
with open(f'{DIR}/index.js', 'w') as f:
    f.write('// Generated by scripts/crop-catan-rules.py from Catan.pdf. Do not edit by hand.\n// What each image shows: manifest.json.\nexport const CATAN_IMG = {\n')
    f.writelines(f"  {m['key']}: require('./{m['file']}'),\n" for m in manifest)
    f.write('};\n')
print(len(manifest), 'images')
