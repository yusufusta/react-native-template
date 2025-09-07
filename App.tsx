import React from 'react';
import { useColorScheme } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useThemeStore } from './src/stores/theme';
import { lightTheme, darkTheme } from './src/styles/theme';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { LoadingProvider } from './src/context/LoadingContext';

import './src/stores/language';

const queryClient = new QueryClient();

const App = () => {
  const isSystemDark = useColorScheme() === 'dark';
  const { isDark } = useThemeStore();

  const currentTheme = isDark || isSystemDark ? darkTheme : lightTheme;

  return (
    <AuthProvider>
      <LoadingProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer theme={{
            ...DefaultTheme,
            dark: isDark,
            colors: {
              primary: currentTheme.colors.primary,
              background: currentTheme.colors.background,
              card: currentTheme.colors.background,
              text: currentTheme.colors.text,
              border: currentTheme.colors.text,
              notification: currentTheme.colors.primary,
            },
          }}>
            <AppNavigator />
          </NavigationContainer>
        </QueryClientProvider>
      </LoadingProvider>
    </AuthProvider>
  );
};

export default App;
