import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { C, F, hard } from '../../constants/data';

const paper = require('../../../assets/images/parchment.jpg');
export { TYPE } from './Wood';
import { TYPE } from './Wood';
export const INK = '#2B1D12';
export const SEPIA = '#6E4B2A';

// One rulebook page: faint parchment texture, thin aged edge, black border with a hard shadow.
export function Sheet({ children, footer, style }) {
  return (
    <View style={[s.sheet, style]}>
      <ImageBackground source={paper} resizeMode="cover" style={s.paper} imageStyle={[s.fillImg, { opacity: 0.4 }]}>
        <View style={s.aged} pointerEvents="none" />
        <View style={s.inner}>{children}</View>
        {footer ? <Text style={s.footer}>{footer}</Text> : null}
      </ImageBackground>
    </View>
  );
}

// Booklet-style chapter separator: ink rule with a diamond in the middle.
export function Divider() {
  return (
    <View style={s.divider} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={s.rule} />
      <View style={s.dot} />
      <View style={s.diamond} />
      <View style={s.dot} />
      <View style={s.rule} />
    </View>
  );
}

export function Kicker({ children }) {
  return <Text style={s.kicker}>{children}</Text>;
}

const s = StyleSheet.create({
  sheet: { borderWidth: 3, borderColor: '#000', backgroundColor: C.panel, ...hard(6) },
  paper: { overflow: 'hidden' },
  fillImg: { width: '100%', height: '100%' }, // web otherwise sizes the image to its 512px source height
  // Two inset borders fake the browned edge of old paper.
  aged: { ...StyleSheet.absoluteFillObject, borderWidth: 3, borderColor: 'rgba(140,90,40,0.22)' },
  inner: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 14, gap: 14 },
  footer: { fontFamily: TYPE, fontSize: 15, color: SEPIA, textAlign: 'center', paddingBottom: 12 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 6, marginVertical: 2 },
  rule: { flex: 1, height: 2, backgroundColor: INK },
  dot: { width: 4, height: 4, backgroundColor: INK },
  diamond: { width: 10, height: 10, backgroundColor: C.accent, borderWidth: 2, borderColor: INK, transform: [{ rotate: '45deg' }] },
  kicker: { fontFamily: F, fontSize: 9, color: SEPIA, letterSpacing: 1 },
});
