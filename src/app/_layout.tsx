import '../../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Suspense } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { UserHydrator } from '@/entities/user';
import '@/shared/i18n';
import { SettingsHydrator } from '@/shared/settings';
import { DatabaseProvider } from '@/shared/storage';
import { useThemeStore } from '@/shared/theme';

function DatabaseLoadingFallback() {
  const colors = useThemeStore((s) => s.colors);
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
      }}
    >
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

export default function RootLayout() {
  const resolved = useThemeStore((s) => s.resolved);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style={resolved === 'dark' ? 'light' : 'dark'} />
        <Suspense fallback={<DatabaseLoadingFallback />}>
          <DatabaseProvider>
            <SettingsHydrator>
              <UserHydrator>
                <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="login" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="exercise/[id]" />
                <Stack.Screen
                  name="exercise/create"
                  options={{ presentation: 'modal' }}
                />
                <Stack.Screen name="workout/[id]/index" />
                <Stack.Screen
                  name="workout/create"
                  options={{ presentation: 'modal' }}
                />
                <Stack.Screen
                  name="workout/[id]/exercise-picker"
                  options={{ presentation: 'modal' }}
                />
                <Stack.Screen
                  name="body-weight/log"
                  options={{ presentation: 'modal' }}
                />
                <Stack.Screen
                  name="progress/exercise-picker"
                  options={{ presentation: 'modal' }}
                />
                </Stack>
              </UserHydrator>
            </SettingsHydrator>
          </DatabaseProvider>
        </Suspense>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
