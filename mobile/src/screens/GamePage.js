import { useRef } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import Block from '../components/rules/Blocks';
import { Divider, INK, Kicker, SEPIA, Sheet, TYPE } from '../components/rules/Parchment';
import { CarvedButton, engraved, Wood } from '../components/rules/Wood';
import { C, F, GAMES, hard, img } from '../constants/data';
import { GAME_INFO } from '../data/gameInfo';

const FAB_SPACE = 94; // floating Game Master button height (App lowers it 12px on this page): the plank under the text keeps it off the text

// Mounted only when there is a source: useVideoPlayer can't be called conditionally.
function Video({ source }) {
  const player = useVideoPlayer(source);
  return <VideoView player={player} style={s.fill} nativeControls contentFit="contain" fullscreenOptions={{ enable: true }} />;
}

// `id` is the GAMES key of the open game; `nav` is the 0..1 menu/page transition value.
export default function GamePage({ id, nav, onBack, onAsk }) {
  const game = GAMES[id];
  const info = GAME_INFO[id];
  const rules = info?.rules;
  const scroll = useRef(null);
  const well = useRef(null);
  const top = useRef(0); // current scroll offset
  const nodes = useRef({}); // section id -> view
  // Measured at tap time: onLayout y goes stale on web when images above finish loading.
  const jump = (key) => nodes.current[key]?.measureInWindow((_, y) => well.current?.measureInWindow((__, wy) =>
    scroll.current?.scrollTo({ y: Math.max(0, y - wy + top.current - 8), animated: false }))); // instant: web smooth-scroll over long chapters took ~2.5 s
  const mark = (key) => (v) => { nodes.current[key] = v; };

  return (
    <Animated.View
      style={[s.gamePage, {
        opacity: nav,
        transform: [
          { translateY: nav.interpolate({ inputRange: [0, 1], outputRange: [80, 0] }) },
          { scale: nav.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
        ],
      }]}>
      <Wood style={s.header}>
        <CarvedButton label="◀" onPress={onBack} a11y="Back" />
        <View style={s.titleBox}>
          {info?.titlePlate
            ? <Image source={info.titlePlate} style={s.plate} accessibilityLabel={game.name} />
            : <Text style={[s.title, engraved, game.name.length > 10 && { fontSize: 12 }]} numberOfLines={1}>{game.name}</Text>}
          {rules && <Text style={[s.subtitle, engraved]}>{rules.subtitle}</Text>}
        </View>
        {rules ? <CarvedButton label="☰" onPress={() => jump('toc')} a11y="Contents" /> : <View style={{ width: 46 }} />}
      </Wood>

      <Wood faint style={s.frame}>
        <View style={s.well} ref={well}>
          <ScrollView ref={scroll} contentContainerStyle={s.body} showsVerticalScrollIndicator={false}
            scrollEventThrottle={32} onScroll={(e) => { top.current = e.nativeEvent.contentOffset.y; }}>
            {info ? (
              <>
                <Wood faint style={[s.card, { backgroundColor: C.wood }]}>
                  <Image source={img[id]} style={s.emblem} />
                  <View style={s.facts}>
                    <Fact label="PLAYERS" value={info.players} />
                    <Fact label="TIME" value={info.time} />
                    <Fact label="AGE" value={info.age} />
                    <Fact label="DESIGN" value={info.year ? `${info.designer}, ${info.year}` : info.designer} />
                  </View>
                </Wood>

                {(info.video || rules) && (
                  <View style={s.panel}>
                    <Text style={s.panelHead}>HOW TO PLAY</Text>
                    <View style={s.video}>
                      {info.video ? <Video source={info.video} /> : <Text style={s.soon}>VIDEO{'\n'}COMING SOON</Text>}
                    </View>
                  </View>
                )}

                {info.overview && (
                  <Sheet>
                    <Kicker>OVERVIEW</Kicker>
                    <Text style={s.h1}>About the game</Text>
                    <Divider />
                    <Block b={{ type: 'p', text: info.overview.text }} images={{}} />
                    <Block b={{ type: 'image', key: 'scene' }} images={{ scene: info.overview.scene }} />
                    <Kicker>KEY FACTS</Kicker>
                    <Block b={{ type: 'list', items: info.overview.facts }} images={{}} />
                  </Sheet>
                )}

                {rules && (
                  <Sheet>
                    <Kicker>SUMMARY</Kicker>
                    <Text style={s.h1}>{game.name[0] + game.name.slice(1).toLocaleLowerCase('tr')} in one minute</Text>
                    <Divider />
                    {rules.book.summary.map((t, i) => (
                      <View key={i} style={s.step}>
                        <Text style={s.stepNo}>{i + 1}</Text>
                        <Text style={[s.stepText, s.summaryText]}>{t}</Text>
                      </View>
                    ))}
                  </Sheet>
                )}

                {rules && (
                  <>
                    <View ref={mark('toc')}>
                      <Sheet>
                        <Kicker>CONTENTS</Kicker>
                        <Text style={s.h1}>Chapters</Text>
                        <Divider />
                        {rules.book.sections.map((sec, i) => (
                          <Pressable key={sec.id} onPress={() => jump(sec.id)} accessibilityRole="link"
                            style={({ pressed }) => [s.tocRow, pressed && s.tocPressed]}>
                            <Text style={s.tocNo}>{String(i + 1).padStart(2, '0')}</Text>
                            <Text style={s.tocTitle}>{sec.title}</Text>
                            <Text style={s.tocPage}>{sec.pages?.[0]}</Text>
                          </Pressable>
                        ))}
                      </Sheet>
                    </View>

                    {rules.book.sections.map((sec, i) => (
                      <View key={sec.id} ref={mark(sec.id)}>
                        <Sheet footer={`— ${rules.source(sec)} —`}>
                          <Kicker>CHAPTER {i + 1}</Kicker>
                          <Text style={s.h1}>{sec.title}</Text>
                          <Divider />
                          {sec.blocks.map((b, j) => <Block key={j} b={b} images={rules.images} />)}
                          <Pressable onPress={() => onAsk?.(sec)} accessibilityRole="button"
                            style={({ pressed }) => [s.ask, pressed && s.askPressed]}>
                            <Image source={img.bot} style={s.askAvatar} />
                            <View style={{ flex: 1 }}>
                              <Text style={s.askText}>ASK THE GAME MASTER</Text>
                              <Text style={s.askSub}>about “{sec.title}”</Text>
                            </View>
                          </Pressable>
                        </Sheet>
                      </View>
                    ))}
                  </>
                )}
              </>
            ) : (
              <View style={s.panel}>
                <Text style={s.panelHead}>COMING SOON</Text>
                <Text style={s.stepText}>Rules for this game are not ready yet.</Text>
              </View>
            )}
          </ScrollView>
        </View>
        <View style={s.base}>
          <Text style={[s.baseText, engraved]}>Stuck on a rule?{'\n'}Ask the Game Master →</Text>
        </View>
      </Wood>
    </Animated.View>
  );
}

const Fact = ({ label, value }) => !value ? null : (
  <View style={s.fact}>
    <Text style={s.factLabel}>{label}</Text>
    <Text style={s.factValue}>{value}</Text>
  </View>
);

const s = StyleSheet.create({
  gamePage: { ...StyleSheet.absoluteFill, backgroundColor: C.wall },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, paddingVertical: 8, borderBottomWidth: 4, borderBottomColor: '#000' },
  titleBox: { flex: 1, alignItems: 'center', gap: 4 },
  // Carved plate (fal.ai, 3:1) sunk into the plank: dark top/left wall, lit bottom/right lip.
  plate: { width: 151, height: 53, borderWidth: 2, borderTopColor: '#140B05', borderLeftColor: '#140B05', borderBottomColor: C.woodLight, borderRightColor: C.woodLight },
  title: { fontFamily: F, fontSize: 20 },
  subtitle: { fontFamily: F, fontSize: 8, letterSpacing: 2 },
  // The same walnut forms rails left/right and a base plank under the reading well.
  frame: { flex: 1, paddingHorizontal: 8 },
  well: { flex: 1, backgroundColor: C.wall, borderWidth: 3, borderTopWidth: 0, borderColor: '#000' },
  base: { height: FAB_SPACE, paddingLeft: 10, paddingRight: 110, justifyContent: 'center', borderTopWidth: 2, borderTopColor: C.wood },
  baseText: { fontFamily: TYPE, fontSize: 15, lineHeight: 20 },
  body: { gap: 18, padding: 12, paddingBottom: 24 },
  card: { flexDirection: 'row', padding: 12, gap: 12, alignItems: 'center', borderWidth: 3, borderColor: '#000', ...hard(6) },
  emblem: { width: 96, height: 96, borderWidth: 3, borderColor: '#000' },
  facts: { flex: 1, gap: 8 },
  fact: { gap: 3 },
  factLabel: { fontFamily: F, fontSize: 8, color: C.accent, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  factValue: { fontFamily: TYPE, fontSize: 16, color: C.panel, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  panel: { backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', padding: 14, gap: 10, ...hard(6) },
  panelHead: { fontFamily: F, fontSize: 11, color: C.ink },
  video: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000', borderWidth: 4, borderColor: C.woodDark, alignItems: 'center', justifyContent: 'center', ...hard(4) },
  soon: { fontFamily: F, fontSize: 11, lineHeight: 20, color: C.accent, textAlign: 'center' },
  fill: { width: '100%', height: '100%' },
  h1: { fontFamily: TYPE, fontSize: 26, lineHeight: 32, color: INK },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNo: { fontFamily: F, fontSize: 12, color: C.ink, backgroundColor: C.accent, borderWidth: 2, borderColor: '#000', width: 30, height: 30, lineHeight: 26, marginTop: 1, textAlign: 'center', overflow: 'hidden' },
  stepText: { flex: 1, fontFamily: TYPE, fontSize: 16, lineHeight: 24, color: INK },
  summaryText: { fontSize: 19, lineHeight: 28 },
  tocRow: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: 'rgba(43,29,18,0.35)', borderStyle: 'dotted' },
  tocPressed: { backgroundColor: 'rgba(217,164,65,0.35)' },
  tocNo: { fontFamily: F, fontSize: 10, color: SEPIA, width: 24 },
  tocTitle: { flex: 1, fontFamily: TYPE, fontSize: 17, color: INK },
  tocPage: { fontFamily: TYPE, fontSize: 15, color: SEPIA },
  ask: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, marginTop: 6, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: C.wood, borderWidth: 3, borderColor: '#000', ...hard(4) },
  askPressed: { transform: [{ translateX: 3 }, { translateY: 3 }], ...hard(1) },
  askAvatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: C.accent },
  askText: { fontFamily: F, fontSize: 9, color: C.accent },
  askSub: { fontFamily: TYPE, fontSize: 15, color: C.panel, marginTop: 4 },
});
