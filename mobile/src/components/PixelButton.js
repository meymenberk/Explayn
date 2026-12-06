import { Pressable, StyleSheet, Text } from 'react-native';
import { C, hard } from '../constants/data';
import { shared } from '../styles';

export default function PixelButton({ label, onPress, big, style }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, big && s.btnBig, style, pressed && s.btnPressed]}>
      <Text style={[shared.btnText, big && { fontSize: 12 }]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: { backgroundColor: C.accent, borderWidth: 3, borderColor: C.ink, paddingHorizontal: 12, paddingVertical: 10, alignSelf: 'flex-start', ...hard(4) },
  btnBig: { paddingHorizontal: 16, paddingVertical: 12 },
  btnPressed: { transform: [{ translateX: 3 }, { translateY: 3 }], ...hard(1) },
});
