/**
 * Exquisite - AI-Powered Urban Assistant for Douala
 * 
 * Main entry point for the application.
 * Wraps the app with navigation and gesture handler providers.
 * 
 * Created for investor pitch demo — frontend only, no backend.
 * All data is mock/simulated. AI responses are keyword-matched.
 * 
 * @author Exquisite Team
 * @version 1.0.0
 */

import React from 'react';
import { Platform, StatusBar, LogBox, View, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

// Suppress non-critical warnings for demo
LogBox.ignoreLogs(['Warning:']);

export default function App() {
  const content = (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </GestureHandlerRootView>
  );

  // On web, wrap in a phone-sized frame for pitch demos
  if (Platform.OS === 'web') {
    return (
      <View style={styles.webBg}>
        <View style={styles.phoneFrame}>
          {/* Notch */}
          <View style={styles.notch}>
            <View style={styles.notchPill} />
          </View>
          {content}
        </View>
      </View>
    );
  }

  return content;
}

const PHONE_W = 390;
const PHONE_H = 844;

const styles = StyleSheet.create({
  webBg: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneFrame: {
    width: PHONE_W,
    height: PHONE_H,
    borderRadius: 44,
    overflow: 'hidden',
    backgroundColor: '#09090B',
    borderWidth: 3,
    borderColor: '#27272A',
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 40,
    elevation: 20,
  },
  notch: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    alignItems: 'center',
    paddingTop: 10,
  },
  notchPill: {
    width: 120,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#000000',
  },
});
