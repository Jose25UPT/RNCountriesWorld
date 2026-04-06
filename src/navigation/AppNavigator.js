import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CountryListScreen } from '../screens/CountryListScreen';
import { CountryDetailScreen } from '../screens/CountryDetailScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#f5f5f7' }, headerTintColor: '#111' }}>
    <Stack.Screen name="CountryList" component={CountryListScreen} options={{ title: '🌍 Países del Mundo' }} />
    <Stack.Screen name="CountryDetail" component={CountryDetailScreen} options={{ title: 'Detalles' }} />
  </Stack.Navigator>
);