import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Plant Classifier mobile demo</Text>
      <Text>Built on Expo SDK 58.</Text>
      <Text>The mobile demo captures and previews photos. It does not display a model prediction.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
});
