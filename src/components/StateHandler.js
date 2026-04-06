import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Pressable } from 'react-native';

export const StateHandler = ({ isLoading, error, isEmpty, onRetry, children }) => {
  if (isLoading) return <ActivityIndicator size="large" style={styles.center} />;
  if (error) return (
    <View style={styles.center}>
      <Text style={styles.error}>⚠️ {error.message}</Text>
      {onRetry && (
        <Pressable style={styles.btn} onPress={onRetry}>
          <Text style={styles.btnText}>Reintentar</Text>
        </Pressable>
      )}
    </View>
  );
  if (isEmpty) return <Text style={styles.center}>No se encontraron países</Text>;
  return <>{children}</>;
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  error: { color: '#d32f2f', textAlign: 'center', marginBottom: 12 },
  btn: { backgroundColor: '#007AFF', padding: 10, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
});