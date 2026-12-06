import { Animated, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import PixelButton from '../components/PixelButton';
import { C, F, GAMES, hard, img } from '../constants/data';
import { GAME_INFO } from '../data/gameInfo';
import { shared } from '../styles';

// Mounted only when there is a source: useVideoPlayer can't be called conditionally.
function Video({ source }) {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={s.fill} nativeControls contentFit="contain" fullscreenOptions={{ enable: true }} />;
}

// `id` is the GAMES key of the open game; `nav` is the 0..1 menu/page transition value.
export default function GamePage({ id, nav, onBack }) {
  const game = GAMES[id];
  const info = GAME_INFO[id];
  return (
    <Animated.View
      style={[s.gamePage, {
        opacity: nav,
        transform: [
          { translateY: nav.interpolate({ inputRange: [0, 1], outputRange: [80, 0] }) },
          { scale: nav.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
        ],
      }]}>
      <View style={s.header}>
        <Text style={s.title} numberOfLines={2}>{game.name}</Text>
        <PixelButton label="◀ BACK" onPress={onBack} />
      </View>
      <ScrollView contentContainerStyle={s.body}>
        {info ? (
          <>
            <View style={[shared.bookcase, s.card]}>
              <Image source={img[id]} style={s.emblem} />
              <View style={s.facts}>
                <Fact label="PLAYERS" value={info.players} />
                <Fact label="TIME" value={info.time} />
                <Fact label="AGE" value={info.age} />
                <Fact label="DESIGN" value={`${info.designer}, ${info.year}`} />
              </View>
            </View>
            <View style={s.panel}>
              <Text style={s.panelHead}>OVERVIEW</Text>
              <Text style={s.text}>{info.overview}</Text>
            </View>
            <View style={s.panel}>
              <Text style={s.panelHead}>HOW TO PLAY</Text>
              <View style={s.video}>
                {info.video ? <Video source={info.video} /> : <Text style={s.soon}>VIDEO{'\n'}COMING SOON</Text>}
              </View>
            </View>
          </>
        ) : (
          <View style={s.panel}>
            <Text style={shared.panelTitle}>COMING SOON</Text>
            <Text style={[s.text, { textAlign: 'center' }]}>Rules for this game are not ready yet.</Text>
          </View>
        )}
      </ScrollView>
    </Animated.View>
  );
}

const Fact = ({ label, value }) => (
  <View style={s.fact}>
    <Text style={s.factLabel}>{label}</Text>
    <Text style={s.factValue}>{value}</Text>
  </View>
);

const s = StyleSheet.create({
  gamePage: { ...StyleSheet.absoluteFillObject, backgroundColor: C.wall, padding: 20, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  title: { flex: 1, fontFamily: F, fontSize: 20, color: C.accent, textShadowColor: '#000', textShadowOffset: { width: 3, height: 3 }, textShadowRadius: 0 },
  body: { gap: 18, paddingBottom: 130 }, // room for the Game Master button
  card: { flexDirection: 'row', padding: 12, gap: 12, alignItems: 'center' },
  emblem: { width: 110, height: 110, borderWidth: 3, borderColor: '#000' },
  facts: { flex: 1, gap: 8 },
  fact: { gap: 3 },
  factLabel: { fontFamily: F, fontSize: 8, color: C.accent },
  factValue: { fontSize: 14, fontWeight: '700', color: C.panel },
  panel: { backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', padding: 14, gap: 10, ...hard(6) },
  panelHead: { fontFamily: F, fontSize: 11, color: C.ink },
  text: { fontSize: 15, lineHeight: 22, color: C.ink },
  video: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000', borderWidth: 4, borderColor: C.woodDark, alignItems: 'center', justifyContent: 'center', ...hard(4) },
  soon: { fontFamily: F, fontSize: 11, lineHeight: 20, color: C.accent, textAlign: 'center' },
  fill: { width: '100%', height: '100%' },
});
