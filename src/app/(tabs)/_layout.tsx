import { Redirect, Tabs } from 'expo-router';
import {
  BarChart3,
  Dumbbell,
  Home,
  ListChecks,
  Settings as SettingsIcon,
} from 'lucide-react-native';
import { type ComponentType } from 'react';

import { useUserStore } from '@/entities/user';
import { useTranslation } from '@/shared/i18n';
import { useThemeStore } from '@/shared/theme';

type IconProps = { color: string; size: number };
type LucideIcon = ComponentType<{ color?: string; size?: number; strokeWidth?: number }>;

function makeIcon(Icon: LucideIcon) {
  return function TabIcon({ color, size }: IconProps) {
    return <Icon color={color} size={size} strokeWidth={2} />;
  };
}

export default function TabsLayout() {
  const colors = useThemeStore((s) => s.colors);
  const user = useUserStore((s) => s.user);
  const { t } = useTranslation();

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{ title: t('tabs.home'), tabBarIcon: makeIcon(Home) }}
      />
      <Tabs.Screen
        name="workouts"
        options={{ title: t('tabs.workouts'), tabBarIcon: makeIcon(ListChecks) }}
      />
      <Tabs.Screen
        name="exercises"
        options={{ title: t('tabs.exercises'), tabBarIcon: makeIcon(Dumbbell) }}
      />
      <Tabs.Screen
        name="progress"
        options={{ title: t('tabs.progress'), tabBarIcon: makeIcon(BarChart3) }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: t('tabs.settings'), tabBarIcon: makeIcon(SettingsIcon) }}
      />
    </Tabs>
  );
}
