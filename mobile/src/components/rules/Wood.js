import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from '../../constants/data';

const grain = require('../../../assets/images/wood.png');
export const TYPE = 'SpecialElite_400Regular'; // typewriter face; covers Turkish İ ı Ş ş Ğ ğ

// Walnut plank (fal.ai texture) under a heavy glaze so the grain is only a hint.
// `faint`: flat palette-C wood with the grain barely showing (rails, card, base).
export function Wood({ style, children, faint, ...rest }) {
  return (
    <View style={[faint && s.flat, style]} {...rest}>
      <Image source={grain} resizeMode="cover" style={[s.fill, faint && s.faintImg]} />
      {!faint && <View style={s.glaze} pointerEvents="none" />}
      {children}
    </View>
  );
}

// Carved look matching the title plate: pale fresh-cut wood in the groove, dark wall above-left.
export const engraved = { color: '#E9C98F', textShadowColor: '#140B05', textShadowOffset: { width: -1.5, height: -1.5 }, textShadowRadius: 0 };

// A square hollow cut into the plank, glyph carved into its floor.
export function CarvedButton({ label, onPress, a11y }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={a11y} hitSlop={4}
      style={({ pressed }) => [s.recess, pressed && s.recessPressed]}>
      <Text style={[s.glyph, engraved]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' }, // width/height: web otherwise sizes the image to its source
  glaze: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(42,28,20,0.6)' },
  flat: { backgroundColor: C.woodDark },
  faintImg: { opacity: 0.12 },
  // Inset bevel: shadowed top/left walls, lit bottom/right walls.
  recess: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(20,11,5,0.55)', borderWidth: 3, borderTopColor: '#140B05', borderLeftColor: '#140B05', borderBottomColor: C.woodLight, borderRightColor: C.woodLight },
  recessPressed: { backgroundColor: 'rgba(20,11,5,0.6)' },
  glyph: { fontSize: 24, fontWeight: '900' },
});
