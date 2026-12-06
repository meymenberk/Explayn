import { Animated, StyleSheet } from 'react-native';
import PixelButton from '../components/PixelButton';
import { C } from '../constants/data';

// Game page: design comes next; for now only the way back. `nav` is the 0..1 menu/page transition value.
export default function GamePage({ nav, onBack }) {
  return (
        <Animated.View
          style={[s.gamePage, {
            opacity: nav,
            transform: [
              { translateY: nav.interpolate({ inputRange: [0, 1], outputRange: [80, 0] }) },
              { scale: nav.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
            ],
          }]}>
          <PixelButton label="◀ BACK" onPress={onBack} />
        </Animated.View>
  );
}

const s = StyleSheet.create({
  gamePage: { ...StyleSheet.absoluteFillObject, backgroundColor: C.wall, padding: 20 },
});
