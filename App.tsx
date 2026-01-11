import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import Header from './src/components/Header';
import { initDatabase } from './src/database/database';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default function App() {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <AuthProvider>
      <NavigationContainer>
        <View style={styles.container}>
          <Header />
          <AppNavigator />
        </View>
        <StatusBar style="auto" />
      </NavigationContainer>
    </AuthProvider>
  );
}