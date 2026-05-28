import React, { useEffect } from 'react';
import { Buffer } from 'buffer';
if (typeof global.Buffer === 'undefined') {
  global.Buffer = Buffer;
}
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, StatusBar as RNStatusBar } from 'react-native';
import { useConversionStore } from '../src/store/conversionStore';
import 'react-native-reanimated';

export default function RootLayout() {
  // Initialize the SQLite local database on startup
  useEffect(() => {
    useConversionStore.getState().init().catch(err => {
      console.error('Failed to initialize conversion history store:', err);
    });
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="dark" backgroundColor="#F8FAFC" translucent={false} />
      <RNStatusBar barStyle="dark-content" backgroundColor="#F8FAFC" translucent={false} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#F8FAFC' },
          headerTintColor: '#0F172A',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          contentStyle: { backgroundColor: '#F8FAFC' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="convert/progress"
          options={{ title: 'Converting…', headerBackVisible: false }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
