import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { C, hard } from '../constants/data';
import { shared } from '../styles';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={s.search}>
      <Text style={s.searchIcon}>⌕</Text>
      <TextInput value={value} onChangeText={onChange} placeholder="Search games..." placeholderTextColor="#8A7A62" style={s.searchInput} />
      {!!value && (
        <Pressable onPress={() => onChange('')} accessibilityLabel="Clear search" style={s.searchClear}>
          <Text style={shared.btnText}>X</Text>
        </Pressable>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.panel, borderWidth: 4, borderColor: '#000', paddingHorizontal: 14, height: 64, gap: 10, ...hard(6) },
  searchIcon: { fontSize: 30, color: C.ink, marginTop: -4 },
  searchInput: { flex: 1, fontSize: 18, color: C.ink, height: '100%', outlineStyle: 'none' },
  searchClear: { backgroundColor: C.accent, borderWidth: 3, borderColor: '#000', paddingHorizontal: 9, paddingVertical: 7 },
});
