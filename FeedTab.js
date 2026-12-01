import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

const samplePosts = [
  {
    id: '1',
    title: 'Context API vs. Prop Drilling',
    body: 'Sharing state through AppContext lets both tabs read and update values directly.',
  },
  {
    id: '2',
    title: 'Instant Cross-Tab Sync',
    body: 'Update your name, status, or dark mode in the Settings tab and switch back here.',
  },
];

export default function FeedTab() {
  const { username, statusMessage, isDarkMode, isSaving } = useContext(AppContext);

  return (
    <ScrollView
      style={[styles.container, isDarkMode && styles.darkContainer]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.profileBanner, isDarkMode && styles.darkCard]}>
        <Text style={[styles.label, isDarkMode && styles.mutedDark]}>ACTIVE USER</Text>
        <Text style={[styles.username, isDarkMode && styles.lightText]}>{username}</Text>
        <Text style={[styles.status, isDarkMode && styles.mutedDark]}>"{statusMessage}"</Text>
        <Text style={styles.themeBadge}>
          Theme: {isDarkMode ? 'Dark Mode' : 'Light Mode'}
        </Text>
        {isSaving && <Text style={styles.savingText}>Saving...</Text>}
      </View>

      <Text style={[styles.sectionTitle, isDarkMode && styles.lightText]}>Dashboard Feed</Text>

      {samplePosts.map((post) => (
        <View key={post.id} style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.postTitle, isDarkMode && styles.lightText]}>{post.title}</Text>
          <Text style={[styles.postBody, isDarkMode && styles.mutedDark]}>{post.body}</Text>
          <Text style={[styles.authorNote, isDarkMode && styles.mutedDark]}>
            Viewing as {username}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  darkContainer: {
    backgroundColor: '#111827',
  },
  content: {
    padding: 16,
  },
  profileBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  darkCard: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#6B7280',
  },
  username: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  status: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 4,
    fontStyle: 'italic',
  },
  themeBadge: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 10,
  },
  savingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  postBody: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  authorNote: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 10,
  },
  lightText: {
    color: '#F9FAFB',
  },
  mutedDark: {
    color: '#9CA3AF',
  },
});