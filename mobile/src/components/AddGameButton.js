import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { C } from '../constants/data';
import PixelButton from './PixelButton';

// Demo only: opens the camera to take a photo; the photo is not used for anything.
export default function AddGameButton() {
  const [note, setNote] = useState('');
  const open = async () => {
    setNote('');
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync(); // no-op on web
      if (!perm.granted) return setNote('Camera access was denied. Allow it in your phone settings to add a game.');
      await ImagePicker.launchCameraAsync({ mediaTypes: ['images'] }); // result ignored on purpose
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
