import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import AddGameButton from '../components/AddGameButton';
import PixelButton from '../components/PixelButton';
import SearchBar from '../components/SearchBar';
import Shelf from '../components/Shelf';
import { C, GAMES, PER_SHELF, POPULAR, SAVED, hard, img } from '../constants/data';
import { shared } from '../styles';
import Library from './Library';

// The scrolling menu: logo, search, then either the main shelves or the full library.
export default function MainMenu({ query, setQuery, library, setLibrary, onScan, onAddPhoto, selected, onShelfPress }) {
  const match = (id) => GAMES[id].name.toLowerCase().includes(query.trim().toLowerCase());
  const all = Object.keys(GAMES).filter(match);
  const rows = Array.from({ length: Math.max(1, Math.ceil(all.length / PER_SHELF)) }, (_, i) => all.slice(i * PER_SHELF, (i + 1) * PER_SHELF));

  return (
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.header}>
          <Image source={img.logo} style={s.logo} resizeMode="contain" accessibilityLabel="Explayn" />
          {library && <PixelButton label="◀ BACK" onPress={() => setLibrary(false)} />}
        </View>

        <SearchBar value={query} onChange={setQuery} />

        {library ? (
          <Library all={all} rows={rows} selected={selected} onShelfPress={onShelfPress} />
        ) : (
          <>
            <View style={s.qrPanel}>
              <Image source={img.qr} style={s.qrImg} />
              <View style={{ flex: 1, gap: 10 }}>
                <Text style={shared.panelTitle}>SCAN A BOX</Text>
                <Text style={s.panelText}>Point the camera at the QR code on the box to hear its rules.</Text>
                <PixelButton big label="▶ SCAN QR" onPress={onScan} />
              </View>
            </View>

            <View style={shared.bookcase}>
              <Shelf label="SAVED" name="saved" ids={SAVED.filter(match)} selected={selected} onPress={onShelfPress} />
              <Shelf label="POPULAR" name="popular" ids={POPULAR.filter(match)} selected={selected} onPress={onShelfPress} />
            </View>

            <PixelButton big label="▦ FULL LIBRARY" onPress={() => setLibrary(true)} style={s.libraryBtn} />
            <AddGameButton onPhoto={onAddPhoto} />
          </>
        )}
      </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: 16, paddingBottom: 120, gap: 18, maxWidth: 520, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 },
  logo: { width: 230, height: 80, backgroundColor: C.panel, borderWidth: 3, borderColor: '#000', ...hard(4) },
  libraryBtn: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 18 },
  qrPanel: { flexDirection: 'row', gap: 14, backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', padding: 12, alignItems: 'center', ...hard(6) },
  qrImg: { width: 116, height: 116, borderWidth: 3, borderColor: '#000' },
  panelText: { fontSize: 13, color: '#5A4632', lineHeight: 18 },
});
