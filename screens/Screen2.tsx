import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Screen2() {
  return (
    <View style={styles.container}>
      <Text>This is second screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});