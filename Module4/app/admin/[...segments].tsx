import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useLocalSearchParams } from 'expo-router';

const AdminCatchAll = () => {
  const { segments } = useLocalSearchParams<{ segments?: string | string[] }>();

  const pathDisplay = Array.isArray(segments)
    ? segments.join('/')
    : segments ?? '';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Catch-All</Text>
      <Text style={styles.pathText}>Path: {pathDisplay || 'admin'}</Text>
    </View>
  );
};

export default AdminCatchAll;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  pathText: {
    fontSize: 16,
    color: '#333',
  },
});