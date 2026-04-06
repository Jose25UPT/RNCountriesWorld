import React, { useState, useCallback } from 'react';
import { View, FlatList, TextInput, StyleSheet, SafeAreaView } from 'react-native';
import { useAllCountries, useSearchCountries } from '../hooks/useCountries';
import { CountryCard } from '../components/CountryCard';
import { StateHandler } from '../components/StateHandler';

export const CountryListScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const isSearching = query.length > 2;

  const { data: all, isLoading: loadingAll, error: errAll, refetch: refetchAll } = useAllCountries();
  const { data: search, isLoading: loadingSearch, error: errSearch } = useSearchCountries(query);

  const data = isSearching ? search : all;
  const isLoading = isSearching ? loadingSearch : loadingAll;
  const error = isSearching ? errSearch : errAll;

  const handleNavigate = useCallback((code) => {
    navigation.navigate('CountryDetail', { code });
  }, [navigation]);

  const renderItem = useCallback(({ item }) => (
    <CountryCard item={item} onPress={handleNavigate} />
  ), [handleNavigate]);

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Buscar país..."
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
        accessibilityLabel="Buscar país por nombre"
      />
      <StateHandler isLoading={isLoading} error={error} isEmpty={data?.length === 0} onRetry={refetchAll}>
        <FlatList
          data={data || []}
          keyExtractor={(item) => item.cca3}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          removeClippedSubviews
          initialNumToRender={15}
          maxToRenderPerBatch={20}
          windowSize={5}
          refreshing={isLoading}
          onRefresh={refetchAll}
        />
      </StateHandler>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  search: { margin: 16, padding: 12, backgroundColor: '#fff', borderRadius: 10, fontSize: 16 },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
});