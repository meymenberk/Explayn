import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { C, F, SHELF_H } from '../constants/data';
import { shared } from '../styles';
import Spine from './Spine';

export default function Shelf({ label, name, ids, selected, onPress }) {
  return (
    <View>
      {label && <View style={shared.plaque}><Text style={shared.plaqueText}>{label}</Text></View>}
      <View style={s.compartment}>
        {ids.length === 0 ? (
          <Text style={s.empty}>NO MATCHING GAMES</Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
            {ids.map((id) => <Spine key={id} id={id} selected={selected === `${name}:${id}`} onPress={(g) => onPress(name, g)} />)}
          </ScrollView>
        )}
      </View>
      <View style={s.plank} />
    </View>
  );
}

const s = StyleSheet.create({
  compartment: { height: SHELF_H, backgroundColor: '#1B110B', borderTopWidth: 6, borderTopColor: '#120B07', justifyContent: 'flex-end' },
  row: { paddingHorizontal: 10, gap: 3, alignItems: 'flex-end' },
  plank: { height: 18, backgroundColor: C.woodLight, borderTopWidth: 4, borderTopColor: '#B07A4E', borderBottomWidth: 4, borderBottomColor: C.woodDark },
  empty: { fontFamily: F, fontSize: 10, color: '#8A7A62', textAlign: 'center', marginBottom: 100 },
});
