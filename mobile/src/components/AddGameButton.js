import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { C } from '../constants/data';
import PixelButton from './PixelButton';

// Demo only: opens the camera; after a photo is taken, onPhoto(uri) opens the Add Game page. Cancel = nothing happens.
export default function AddGameButton({ onPhoto }) {
  const [note, setNote] = useState('');
  const open = async () => {
    setNote('');
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync(); // no-op on web
      if (!perm.granted) return setNote('Camera access was denied. Allow it in your phone settings to add a game.');
      const res = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'] });
      if (!res.canceled && res.assets?.[0]?.uri) onPhoto(res.assets[0].uri);
    } catch {
      setNote('The camera could not be opened on this device.');
    }
  };
  return (
    <View style={s.wrap}>
      <PixelButton big label="+ ADD NEW GAME" onPress={open} style={s.btn} />
      {!!note && <Text style={s.note}>{note}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { gap: 8 },
  btn: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 18, minHeight: 56 },
  note: { fontSize: 13, color: C.panel, lineHeight: 18, textAlign: 'center' },
});
