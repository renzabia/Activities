import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [username, setUsername] = useState('Alex Rivera');
  const [statusMessage, setStatusMessage] = useState('Working on React Native tabs');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const updateProfileSettings = async ({ nextUsername, nextStatus, nextDarkMode }) => {
    setError('');

    if (!nextUsername.trim()) {
      setError('Display name cannot be empty.');
      return false;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setUsername(nextUsername.trim());
    setStatusMessage(nextStatus.trim() || 'Available');
    setIsDarkMode(nextDarkMode);
    setIsSaving(false);
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        username,
        statusMessage,
        isDarkMode,
        isSaving,
        error,
        updateProfileSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}