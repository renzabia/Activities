import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider } from './AppContext';
import FeedTab from './FeedTab';
import SettingsTab from './SettingsTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#2563EB' },
            headerTintColor: '#FFFFFF',
            tabBarActiveTintColor: '#2563EB',
            tabBarInactiveTintColor: '#6B7280',
          }}
        >
          <Tab.Screen name="Feed" component={FeedTab} />
          <Tab.Screen name="Settings" component={SettingsTab} />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}