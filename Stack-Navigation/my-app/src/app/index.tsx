import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const Index = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Home Screen</Text>
        <Text style={styles.subtitle}>
          Welcome to the Stack Navigation app. Edit src/app/index.tsx to customize this screen.
        </Text>
        <Link href="/about" asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Go to About</Text>
          </Pressable> 
        </Link>
        <Link href="/profile" asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Go to profile</Text>
          </Pressable> 
        </Link>
      </View>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#475569',
  },
  link: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
});