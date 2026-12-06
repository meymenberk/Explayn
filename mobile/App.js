import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { SpecialElite_400Regular } from '@expo-google-fonts/special-elite';
import Chat from './src/components/Chat';
import GameMasterButton from './src/components/GameMasterButton';
import PixelButton from './src/components/PixelButton';
import Scanner from './src/components/Scanner';
import { C, GAMES, PULL_MS, hard } from './src/constants/data';
import AddGamePage from './src/screens/AddGamePage';
import GamePage from './src/screens/GamePage';
import MainMenu from './src/screens/MainMenu';
import { shared } from './src/styles';

export default function App() {
  const [fontsLoaded] = useFonts({ PressStart2P_400Regular, SpecialElite_400Regular });
  const [query, setQuery] = useState('');
  const [library, setLibrary] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [found, setFound] = useState(null);
  const [selected, setSelected] = useState(null); // "shelf:game" of the box pulled out
  const [game, setGame] = useState(null); // open game page
  const [photo, setPhoto] = useState(null); // uri of the photo for the demo Add Game page (null = page closed)
  const nav = useRef(new Animated.Value(0)).current; // 0 = menu, 1 = game page or Add Game page
  const [chatting, setChatting] = useState(false);
  const [section, setSection] = useState(null); // rulebook section the chat was opened from (null = general)
  const ask = (sec = null) => { setSection(sec); setChatting(true); };

  // Demo scanner: pretend to read the box's QR code after a moment.
  useEffect(() => {
    if (!scanning) return;
    setFound(null);
    const t = setTimeout(() => setFound('catan'), 2000);
    return () => clearTimeout(t);
  }, [scanning]);

  const openGame = (id) => {
    setGame(id);
    Animated.timing(nav, { toValue: 1, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  };
  const openAdd = (uri) => {
    setPhoto(uri);
    Animated.timing(nav, { toValue: 1, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  };
  const goBack = () =>
    Animated.timing(nav, { toValue: 0, duration: 380, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() => {
      setGame(null);
      setSelected(null);
      setPhoto(null);
    });
  // One tap: the box is pulled out of the shelf, then the game page opens.
  const opening = useRef(false);
  const onShelfPress = (shelf, id) => {
    if (opening.current) return; // ignore taps while a box is already on its way out
    opening.current = true;
    setSelected(`${shelf}:${id}`);
    setTimeout(() => {
      opening.current = false;
      openGame(id);
    }, PULL_MS);
  };

  if (!fontsLoaded) return <View style={s.screen} />;

  return (
    <SafeAreaProvider>
    <SafeAreaView style={s.screen}>
      <StatusBar style="light" />
      {/* Absolute children ignore the SafeAreaView's padding, so they live inside this plain container: it sits inside the safe area. */}
      <View style={s.stage}>
      {/* Menu zooms into the shelf and fades while the game page rises in. */}
      <Animated.View
        pointerEvents={game || photo ? 'none' : 'auto'}
        style={{ flex: 1, opacity: nav.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }), transform: [{ scale: nav.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) }] }}>
      <MainMenu query={query} setQuery={setQuery} library={library} setLibrary={setLibrary} onScan={() => setScanning(true)} onAddPhoto={openAdd} selected={selected} onShelfPress={onShelfPress} />
      </Animated.View>

      {game && <GamePage id={game} nav={nav} onBack={goBack} onAsk={ask} />}
      {photo && <AddGamePage nav={nav} photo={photo} onBack={goBack} />}
      {/* Above both screens so the chat can be opened on the game page too. Hidden on the Add Game page: it would cover the inputs. */}
      {!photo && (
        <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, game && { transform: [{ translateY: 12 }] }]}>
          <GameMasterButton onPress={() => ask()} />
        </View>
      )}
      </View>
      <Chat visible={chatting} onClose={() => setChatting(false)} game={game} section={section} />

      <Modal visible={scanning} transparent animationType="fade" onRequestClose={() => setScanning(false)}>
        <View style={s.overlay}>
          <View style={s.sheet}>
            <Scanner found={found} />
            <Text style={shared.panelTitle}>{found ? `FOUND: ${GAMES[found].name}` : 'SCANNING...'}</Text>
            {found && <PixelButton big label="OPEN GAME" onPress={() => { setScanning(false); openGame(found); }} />}
            <PixelButton label="CANCEL" onPress={() => setScanning(false)} />
          </View>
        </View>
      </Modal>

    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  stage: { flex: 1 },
  screen: { flex: 1, backgroundColor: C.wall, overflow: 'hidden' }, // the zoomed-out menu must not widen the page
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  sheet: { backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', padding: 20, alignItems: 'center', gap: 14, width: '100%', maxWidth: 360, ...hard(8) },
});
