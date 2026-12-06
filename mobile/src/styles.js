import { StyleSheet } from 'react-native';
import { C, F, hard } from './constants/data';

// Styles used by more than one component.
export const shared = StyleSheet.create({
  btnText: { fontFamily: F, fontSize: 10, color: C.ink },
  panelTitle: { fontFamily: F, fontSize: 14, color: C.ink, textAlign: 'center' },
  bookcase: { backgroundColor: C.wood, borderWidth: 4, borderColor: '#000', borderLeftWidth: 14, borderRightWidth: 14, borderLeftColor: C.woodLight, borderRightColor: C.woodDark, paddingTop: 10, gap: 10, ...hard(6) },
  plaque: { alignSelf: 'center', backgroundColor: C.accent, borderWidth: 2, borderColor: '#000', paddingHorizontal: 10, paddingVertical: 5, marginBottom: 6 },
  plaqueText: { fontFamily: F, fontSize: 9, color: C.ink },
});
