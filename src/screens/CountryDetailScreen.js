import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useCountryDetail } from '../hooks/useCountries';

export const CountryDetailScreen = ({ route }) => {
  const { code } = route.params;
  const { data, isLoading, error } = useCountryDetail(code);

  if (isLoading) return <Text style={styles.center}>Cargando...</Text>;
  if (error || !data) return <Text style={styles.center}>Error al cargar detalles</Text>;

  const currencies = data.currencies
    ? Object.values(data.currencies).map(c => `${c.name} (${c.symbol})`).join(', ')
    : 'N/A';
  const languages = data.languages
    ? Object.values(data.languages).join(', ')
    : 'N/A';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: data.flags.svg }} style={styles.flag} />
        <Text style={styles.title}>{data.name.common}</Text>
        <Text style={styles.official}>{data.name.official}</Text>

        <View style={styles.grid}>
          <DetailItem label="Capital" value={data.capital?.[0] || 'N/A'} />
          <DetailItem label="Región" value={`${data.region}${data.subregion ? ` / ${data.subregion}` : ''}`} />
          <DetailItem label="Población" value={data.population.toLocaleString()} />
          <DetailItem label="Moneda" value={currencies} />
          <DetailItem label="Idiomas" value={languages} />
          <DetailItem label="Zona Horaria" value={data.timezones?.[0] || 'N/A'} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const DetailItem = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  scroll: { padding: 20, alignItems: 'center' },
  flag: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  official: { fontSize: 16, color: '#666', marginBottom: 24, textAlign: 'center' },
  grid: { width: '100%', backgroundColor: '#fff', borderRadius: 12, padding: 16, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontSize: 14, color: '#888', fontWeight: '500' },
  value: { fontSize: 14, color: '#111', fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', fontSize: 16 },
});