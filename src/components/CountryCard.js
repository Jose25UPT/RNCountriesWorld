import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * @param {{ item: Object, onPress: Function }} props
 */
export const CountryCard = React.memo(({ item, onPress }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => onPress(item.cca3)}
    accessibilityRole="button"
    accessibilityLabel={`Ver detalles de ${item.name.common}`}
  >
    <Image source={{ uri: item.flags.png }} style={styles.flag} />
    <View style={styles.info}>
      <Text style={styles.name} numberOfLines={1}>{item.name.common}</Text>
      <Text style={styles.region}>{item.region}</Text>
      <Text style={styles.pop}>Población: {item.population.toLocaleString()}</Text>
    </View>
  </TouchableOpacity>
));

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 12, marginVertical: 6, backgroundColor: '#fff', borderRadius: 12, elevation: 2 },
  flag: { width: 60, height: 40, borderRadius: 6, marginRight: 12 },
  info: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: '#111' },
  region: { fontSize: 13, color: '#666', marginTop: 2 },
  pop: { fontSize: 12, color: '#888', marginTop: 2 },
});