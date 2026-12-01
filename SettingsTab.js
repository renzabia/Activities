import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { AppContext } from './AppContext';

export default function SettingsTab() {
  const {
    username,
    statusMessage,
    isDarkMode,
    isSaving,
    error,
    updateProfileSettings,
  } = useContext(AppContext);

  const [draftName, setDraftName] = useState(username);
  const [draftStatus, setDraftStatus] = useState(statusMessage);
  const [draftDarkMode, setDraftDarkMode] = useState(isDarkMode);

  useEffect(() => {
    setDraftName(username);
    setDraftStatus(statusMessage);
    setDraftDarkMode(isDarkMode);
  }, [username, statusMessage, isDarkMode]);

  const handleSave = async () => {
    await updateProfileSettings({
      nextUsername: draftName,
      nextStatus: draftStatus,
      nextDarkMode: draftDarkMode,
    });
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.heading, isDarkMode && styles.lightText]}>Profile & Theme</Text>

      <Text style={[styles.inputLabel, isDarkMode && styles.lightText]}>Display Name</Text>
      <TextInput
        style={[styles.input, isDarkMode && styles.darkInput]}
        value={draftName}
        onChangeText={setDraftName}
        placeholder="Enter display name"
        placeholderTextColor="#9CA3AF"
        editable={!isSaving}
      />

      <Text style={[styles.inputLabel, isDarkMode && styles.lightText]}>Status Message</Text>
      <TextInput
        style={[styles.input, isDarkMode && styles.darkInput]}
        value={draftStatus}
        onChangeText={setDraftStatus}
        placeholder="Enter status message"
        placeholderTextColor="#9CA3AF"
        editable={!isSaving}
      />

      <View style={[styles.switchRow, isDarkMode && styles.darkCard]}>
        <Text style={[styles.inputLabel, styles.switchLabel, isDarkMode && styles.lightText]}>
          Dark Mode
        </Text>
        <Switch
          value={draftDarkMode}
          onValueChange={setDraftDarkMode}
          disabled={isSaving}
        />
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.button, isSaving && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={isSaving}
      >
        <Text style={styles.buttonText}>{isSaving ? 'Saving...' : 'Save Settings'}</Text>
      </TouchableOpacity>

      {isSaving && <Text style={styles.savingHint}>Saving...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  darkContainer: {
    backgroundColor: '#111827',
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    marginBottom: 14,
  },
  darkInput: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
    color: '#F9FAFB',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  darkCard: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
  },
  switchLabel: {
    marginBottom: 0,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#93C5FD',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  savingHint: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
  },
  lightText: {
    color: '#F9FAFB',
  },
});