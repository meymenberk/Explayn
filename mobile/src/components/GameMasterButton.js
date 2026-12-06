import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { C, F, img } from '../constants/data';

// Floating round Game Master button; gently pulses so it reads as "tap me".
export default function GameMasterButton({ onPress }) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.08, duration: 800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return (
    <Animated.View style={[s.fab, { transform: [{ scale: pulse }] }]}>
      <Pressable onPress={onPress} accessibilityLabel="Ask the Game Master">
        <Image source={img.bot} style={s.fabImg} />
      </Pressable>
      <View style={s.fabTag}><Text style={s.fabTagText}>GAME MASTER</Text></View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  fab: { position: 'absolute', right: 20, bottom: 24, alignItems: 'center' },
  fabImg: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, borderColor: C.accent },
  fabTag: { marginTop: -10, backgroundColor: C.accent, borderWidth: 2, borderColor: '#000', paddingHorizontal: 5, paddingVertical: 3 },
  fabTagText: { fontFamily: F, fontSize: 6, color: C.ink },
});
