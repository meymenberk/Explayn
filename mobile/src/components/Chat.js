import { useEffect, useRef, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { askBot } from '../api/askBot';
import { sourceRef } from '../data/rules';
import { C, GAMES, hard, img } from '../constants/data';
import { shared } from '../styles';
import PixelButton from './PixelButton';

export default function Chat({ visible, onClose, game, section }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const name = game && GAMES[game]?.name;
  const current = useRef(game);
  // New game, new conversation.
  useEffect(() => {
    current.current = game;
    setMessages([]);
    setBusy(false);
  }, [game]);
  const send = async () => {
    const text = draft.trim();
    if (!text || busy) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setDraft('');
    setBusy(true);
    const reply = await askBot(next, game, section); // never throws
    if (current.current !== game) return; // game changed while waiting: drop the stale reply
    setMessages([...next, { role: 'assistant', content: reply }]);
    setBusy(false);
  };
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.chatBackdrop} onPress={onClose} accessibilityLabel="Close chat" />
      <View style={s.chatPop}>
        <View style={s.chatHead}>
          <Image source={img.bot} style={s.chatAvatar} />
          <Text style={[shared.panelTitle, { flex: 1, textAlign: 'left', fontSize: 11 }]}>{name ? `GAME MASTER: ${name}` : 'GAME MASTER'}</Text>
          <PixelButton label="X" onPress={onClose} />
        </View>
        <ScrollView style={s.chatLog} contentContainerStyle={{ gap: 8, padding: 10 }}>
          <Text style={[s.bubble, s.botBubble]}>
            {name ? `I'm your Game Master for ${name}.${section ? ` You're reading "${section.title}" (${sourceRef(section)}). Ask me anything about it.` : ' Ask me about setup, turns, scoring or edge cases.'}` : 'Ask me about any rule: setup, turns, scoring, edge cases.'}
          </Text>
          {messages.map((m, i) => (
            <Text key={i} style={[s.bubble, m.role === 'user' ? s.userBubble : s.botBubble]}>{m.content}</Text>
          ))}
          {busy && <Text style={[s.bubble, s.botBubble]}>...</Text>}
        </ScrollView>
        <View style={s.chatInputRow}>
          <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={send} placeholder="Ask a rule question..." placeholderTextColor="#8A7A62" style={s.chatInput} />
          <PixelButton label="SEND" onPress={send} />
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  chatBackdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  chatPop: { position: 'absolute', right: 16, bottom: 120, width: 340, maxWidth: '92%', height: 440, maxHeight: '75%', backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', padding: 12, gap: 10, ...hard(8) },
  chatHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  chatAvatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: '#000' },
  chatLog: { flex: 1, backgroundColor: '#E4D3AF', borderWidth: 3, borderColor: '#000' },
  bubble: { padding: 10, borderWidth: 2, borderColor: '#000', maxWidth: '85%', fontSize: 14, lineHeight: 19 },
  botBubble: { alignSelf: 'flex-start', backgroundColor: C.panel, color: C.ink },
  userBubble: { alignSelf: 'flex-end', backgroundColor: C.accent, color: C.ink },
  chatInputRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  chatInput: { flex: 1, fontSize: 14, backgroundColor: '#fff', borderWidth: 3, borderColor: '#000', padding: 10, color: C.ink },
});
