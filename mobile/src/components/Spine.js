import { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, View } from 'react-native';
import { C, GAMES, hard, spineImg } from '../constants/data';

// Selected = pulled half out of the shelf (grows, lifts, glows) just before its game page opens.
export default function Spine({ id, selected, onPress }) {
  const g = GAMES[id];
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(t, { toValue: selected ? 1 : 0, friction: 6, tension: 120, useNativeDriver: true }).start();
  }, [selected, t]);
  const iw = g.w - 6, ih = g.h - 6; // inside the 3px border
  const GROW = 0.12;
  const scale = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1 + GROW] });
  // Scale grows from the centre; shift up so the box still stands on the plank, then lift a little.
  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -(g.h * GROW) / 2 - 8] });

  return (
    <Pressable onPress={() => onPress(id)} accessibilityLabel={g.name} style={{ zIndex: selected ? 1 : 0 }}>
      <Animated.View style={[s.spine, selected && s.spineSelected, { width: g.w, height: g.h, transform: [{ translateY }, { scale }] }]}>
        {/* Spine art is generated landscape; turn it upright and crop to the box's shape. */}
        <View style={[s.spineArt, { width: ih, height: iw, left: iw / 2 - ih / 2, top: ih / 2 - iw / 2 }]}>
          <Image source={spineImg[id]} style={{ width: ih, height: iw }} resizeMode="cover" />
        </View>
      </Animated.View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  spine: { borderWidth: 3, borderColor: '#000', overflow: 'hidden', backgroundColor: '#000' },
  spineArt: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
  spineSelected: { borderColor: C.accent, ...hard(5) },
});
