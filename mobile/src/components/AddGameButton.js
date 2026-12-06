import { StyleSheet } from 'react-native';
import PixelButton from './PixelButton';

// Demo only (presentation): opens the Add Game page; no camera.
export default function AddGameButton({ onPress }) {
  return <PixelButton big label="+ ADD NEW GAME" onPress={onPress} style={s.btn} />;
}

const s = StyleSheet.create({
  btn: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 18, minHeight: 56 },
});
