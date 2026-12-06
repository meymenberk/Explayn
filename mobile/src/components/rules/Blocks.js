import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { C, F, hard } from '../../constants/data';
import { INK, SEPIA, TYPE } from './Parchment';

// Real pixel size of a bundled image (sync on native and web), or null.
const natural = (src) => { const m = Image.resolveAssetSource?.(src) ?? src; return m?.width ? m : null; };

// Image that keeps its own aspect ratio inside an optional border. Width comes from onLayout and the height is computed,
// so nothing depends on aspectRatio + maxWidth (native sizes the box from the unclamped width and leaves a tall empty frame).
// Portrait crops (single cards) are capped at 110 px: they are ~225 px wide and get blurry on 3x screens.
function Pic({ source, border = 0 }) {
  const n = natural(source);
  const [ratio, setRatio] = useState(n ? n.width / n.height : 4 / 3);
  const [w, setW] = useState(0);
  const outer = Math.min(w, ratio < 1 ? 110 + 2 * border : Infinity);
  const iw = Math.max(outer - 2 * border, 0);
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ alignItems: 'center' }}>
      {w > 0 && (
        <View style={{ width: outer, borderWidth: border, borderColor: INK }}>
          <Image source={source} resizeMode="stretch" style={{ width: iw, height: iw / ratio }}
            onLoad={(e) => { const { width, height } = e.nativeEvent.source ?? {}; if (width && height) setRatio(width / height); }} />
        </View>
      )}
    </View>
  );
}

// Small inline image (cost result): fixed height, width from the real ratio so there are no empty bars.
function Inline({ source, h, style }) {
  const n = natural(source);
  return <Image source={source} resizeMode="stretch" style={[{ height: h, width: n ? h * n.width / n.height : h }, style]} />;
}

// Card-shaped results (e.g. dev_back) get a card slot instead of the flat piece slot.
const isPortrait = (src) => { const m = Image.resolveAssetSource?.(src) ?? src; return m?.height > m?.width; };

// ['grain','grain','ore'] -> [{ key: 'grain', n: 2 }, { key: 'ore', n: 1 }]
const group = (items) => items.reduce((out, key) => {
  const last = out[out.length - 1];
  if (last?.key === key) last.n++; else out.push({ key, n: 1 });
  return out;
}, []);

const CARD_W = 48, CARD_H = 69, FAN = 13; // resource cards are 222×320
function Cards({ k, n, images }) {
  if (!images[k]) return null; // art not delivered yet
  return (
    <View style={{ width: CARD_W + (n - 1) * FAN, height: CARD_H + (n - 1) * 3 }}>
      {Array.from({ length: n }, (_, i) => (
        <Image key={i} source={images[k]} style={[s.card, { left: i * FAN, top: i * 3 }]} />
      ))}
      {n > 1 && <Text style={s.count}>×{n}</Text>}
    </View>
  );
}

export default function Block({ b, images }) {
  switch (b.type) {
    case 'p':
      return <Text style={s.p}>{b.text}</Text>;
    case 'list':
      return (
        <View style={{ gap: 6 }}>
          {b.items.map((t, i) => (
            <View key={i} style={s.li}><View style={s.bullet} /><Text style={[s.p, { flex: 1 }]}>{t}</Text></View>
          ))}
        </View>
      );
    case 'example':
      return (
        <View style={s.example}>
          <View style={s.tag}><Text style={s.tagText}>{b.title ?? 'Example'}</Text></View>
          {b.image && images[b.image] ? <Pic source={images[b.image]} border={2} /> : null}
          <Text style={[s.p, s.italic]}>{b.text}</Text>
        </View>
      );
    case 'image':
      return images[b.key] ? (
        <View style={{ gap: 6 }}>
          <Pic source={images[b.key]} border={3} />
          {b.caption ? <Text style={[s.caption]}>{b.caption}</Text> : null}
        </View>
      ) : null;
    case 'cost': {
      const groups = group(b.items);
      return (
        <View style={s.cost} accessible accessibilityLabel={`${b.label}: ${b.items.join(', ')}`}>
          <View style={s.costHead}>
            <Text style={s.costLabel}>{b.label.toUpperCase()}</Text>
            {b.result && images[b.result] ? <Inline source={images[b.result]} h={isPortrait(images[b.result]) ? CARD_H : 34} style={isPortrait(images[b.result]) ? s.resultCard : null} /> : null}
            <Text style={s.costEq}>=</Text>
          </View>
          <View style={s.costCards}>
            {groups.map((g, i) => (
              <View key={i} style={s.costGroup}>
                {i > 0 && <Text style={s.plus}>+</Text>}
                <Cards k={g.key} n={g.n} images={images} />
              </View>
            ))}
          </View>
        </View>
      );
    }
    default:
      return null;
  }
}

const s = StyleSheet.create({
  p: { fontFamily: TYPE, fontSize: 16, lineHeight: 25, color: INK },
  italic: { fontSize: 15, lineHeight: 23, color: SEPIA },
  caption: { fontFamily: TYPE, fontSize: 15, lineHeight: 21, color: SEPIA, textAlign: 'center' },
  li: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  bullet: { width: 7, height: 7, marginTop: 9, backgroundColor: C.accent, borderWidth: 1.5, borderColor: INK, transform: [{ rotate: '45deg' }] },
  example: { borderWidth: 2, borderColor: INK, backgroundColor: 'rgba(160,110,50,0.13)', padding: 12, paddingTop: 20, gap: 10, marginTop: 8 },
  tag: { position: 'absolute', top: -12, left: 10, backgroundColor: C.accent, borderWidth: 2, borderColor: '#000', paddingHorizontal: 8, paddingVertical: 4 },
  tagText: { fontFamily: TYPE, fontSize: 15, color: C.ink },
  cost: { borderWidth: 2, borderColor: INK, borderStyle: 'dashed', backgroundColor: 'rgba(160,110,50,0.08)', padding: 10, gap: 10 },
  costHead: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 }, // long labels push the result to a new line instead of breaking mid-word
  costLabel: { flexShrink: 0, maxWidth: '100%', fontFamily: TYPE, fontSize: 16, color: C.ink, backgroundColor: C.accent, borderWidth: 2, borderColor: '#000', paddingHorizontal: 8, paddingVertical: 6, overflow: 'hidden' },
  resultCard: { borderWidth: 2, borderColor: '#000', borderRadius: 3 }, // a card as the result (development card)
  costEq: { fontFamily: F, fontSize: 14, color: INK },
  costCards: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 8 },
  costGroup: { flexDirection: 'row', alignItems: 'center' },
  plus: { fontFamily: F, fontSize: 14, color: INK, marginHorizontal: 5 },
  card: { position: 'absolute', width: CARD_W, height: CARD_H, borderWidth: 2, borderColor: '#000', borderRadius: 3, ...hard(2) },
  count: { position: 'absolute', right: -6, bottom: -6, fontFamily: F, fontSize: 9, color: C.panel, backgroundColor: INK, paddingHorizontal: 4, paddingVertical: 3, overflow: 'hidden' },
});
