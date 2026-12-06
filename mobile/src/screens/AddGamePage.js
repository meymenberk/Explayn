import { useState } from 'react';
import { Animated, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import PixelButton from '../components/PixelButton';
import { Divider, INK, Kicker, SEPIA, Sheet, TYPE } from '../components/rules/Parchment';
import { CarvedButton, engraved, Wood } from '../components/rules/Wood';
import { C, F, hard } from '../constants/data';

// Demo only (presentation): shows the photo just taken plus two inputs; SAVE saves nothing.
// `nav` is the 0..1 menu/page transition value shared with the game page.
export default function AddGamePage({ nav, photo, onBack }) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <Animated.View
      style={[s.page, {
        opacity: nav,
        transform: [
          { translateY: nav.interpolate({ inputRange: [0, 1], outputRange: [80, 0] }) },
          { scale: nav.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
        ],
      }]}>
      <Wood style={s.header}>
        <CarvedButton label="◀" onPress={onBack} a11y="Back to the menu" />
        <Text style={[s.title, engraved]} numberOfLines={1}>ADD NEW GAME</Text>
        <View style={{ width: 46 }} />
      </Wood>

      <Wood faint style={s.frame}>
        <KeyboardAvoidingView style={s.well} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <Sheet>
              <Kicker>NEW GAME</Kicker>
              <View style={s.photo}>
                {photo ? <Image source={{ uri: photo }} style={s.fill} resizeMode="cover" accessibilityLabel="The photo you took" /> : <Text style={s.noPhoto}>NO PHOTO</Text>}
              </View>
              <Divider />

              <Text style={s.label}>TITLE</Text>
              <TextInput value={title} onChangeText={setTitle} placeholder="Name of the game" placeholderTextColor={SEPIA} style={s.input} maxLength={60} returnKeyType="next" />

              <Text style={s.label}>DETAILS</Text>
              <TextInput value={details} onChangeText={setDetails} placeholder="Players, play time, a short description…" placeholderTextColor={SEPIA} style={[s.input, s.multi]} multiline textAlignVertical="top" />

              <PixelButton big label="SAVE" onPress={() => setSaved(true)} style={s.save} />
              {saved && <Text style={s.note}>Demo only: nothing was saved.</Text>}
            </Sheet>
          </ScrollView>
        </KeyboardAvoidingView>
      </Wood>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  page: { ...StyleSheet.absoluteFill, backgroundColor: C.wall },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, paddingVertical: 8, borderBottomWidth: 4, borderBottomColor: '#000' },
  title: { flex: 1, fontFamily: F, fontSize: 14, textAlign: 'center' },
  frame: { flex: 1, paddingHorizontal: 8 },
  well: { flex: 1, backgroundColor: C.wall, borderWidth: 3, borderTopWidth: 0, borderColor: '#000' },
  body: { padding: 12, paddingBottom: 28 },
  photo: { width: '100%', aspectRatio: 4 / 3, backgroundColor: '#000', borderWidth: 4, borderColor: C.woodDark, alignItems: 'center', justifyContent: 'center', ...hard(4) },
  fill: { width: '100%', height: '100%' },
  noPhoto: { fontFamily: F, fontSize: 11, color: C.accent },
  label: { fontFamily: F, fontSize: 9, color: SEPIA, letterSpacing: 1 },
  input: { fontFamily: TYPE, fontSize: 17, color: INK, minHeight: 48, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#FBF3DE', borderWidth: 3, borderColor: '#000' },
  multi: { minHeight: 120, lineHeight: 24 },
  save: { alignSelf: 'stretch', alignItems: 'center', minHeight: 52, justifyContent: 'center' },
  note: { fontFamily: TYPE, fontSize: 15, color: SEPIA, textAlign: 'center' },
});
