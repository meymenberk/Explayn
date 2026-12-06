import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { img } from '../constants/data';

export default function Scanner({ found }) {
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(y, { toValue: 196, duration: 900, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(y, { toValue: 0, duration: 900, easing: Easing.linear, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [y]);
  return (
    <View style={s.viewfinder}>
      <Image source={found ? img[found] : img.qr} style={[s.vfImg, !found && { opacity: 0.35 }]} />
      {!found && <Animated.View style={[s.scanLine, { transform: [{ translateY: y }] }]} />}
    </View>
  );
}

const s = StyleSheet.create({
  viewfinder: { width: 200, height: 200, borderWidth: 4, borderColor: '#000', overflow: 'hidden', backgroundColor: '#000' },
  vfImg: { width: '100%', height: '100%' },
  scanLine: { position: 'absolute', left: 0, right: 0, top: 0, height: 4, backgroundColor: '#5CFF7A' },
});
