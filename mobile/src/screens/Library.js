import { Text, View } from 'react-native';
import Shelf from '../components/Shelf';
import { shared } from '../styles';

export default function Library({ all, rows, selected, onShelfPress }) {
  return (
          <View style={shared.bookcase}>
            <View style={shared.plaque}><Text style={shared.plaqueText}>FULL LIBRARY · {all.length} GAMES</Text></View>
            {rows.map((ids, i) => <Shelf key={i} name={`lib${i}`} ids={ids} selected={selected} onPress={onShelfPress} />)}
          </View>
  );
}
