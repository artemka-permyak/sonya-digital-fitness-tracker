import { Plus, X } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useRestTimerStore } from '@/entities/workout';
import { useHaptics } from '@/shared/hooks/useHaptics';
import { useTranslation } from '@/shared/i18n';
import { formatCountdown } from '@/shared/lib/format-duration';
import { useThemeStore } from '@/shared/theme';

export function RestTimerBanner() {
  const endsAt = useRestTimerStore((s) => s.endsAt);
  const durationSec = useRestTimerStore((s) => s.durationSec);
  const extend = useRestTimerStore((s) => s.extend);
  const stop = useRestTimerStore((s) => s.stop);
  const colors = useThemeStore((s) => s.colors);
  const haptics = useHaptics();
  const { t } = useTranslation();
  const expiredRef = useRef(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!endsAt) return;
    expiredRef.current = false;
    const handle = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(handle);
  }, [endsAt]);

  useEffect(() => {
    if (!endsAt) return;
    if (now >= endsAt && !expiredRef.current) {
      expiredRef.current = true;
      void haptics('warning');
      stop();
    }
  }, [endsAt, now, haptics, stop]);

  if (!endsAt) return null;

  const remainingMs = Math.max(0, endsAt - now);
  const remainingSec = Math.ceil(remainingMs / 1000);
  const progress = durationSec > 0 ? Math.min(1, remainingMs / (durationSec * 1000)) : 0;

  const notification = {
    title: t('workouts.rest.notificationTitle'),
    body: t('workouts.rest.notificationBody'),
  };

  return (
    <View
      className="absolute inset-x-3 bottom-3 overflow-hidden rounded-2xl bg-card shadow-lg dark:bg-card-dark"
      style={{ elevation: 6 }}
    >
      <View
        className="absolute inset-y-0 left-0 bg-primary/20 dark:bg-primary-dark/30"
        style={{ width: `${progress * 100}%` }}
      />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <View className="flex-1">
          <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
            {t('workouts.rest.label')}
          </Text>
          <Text className="text-2xl font-bold tabular-nums text-foreground dark:text-foreground-dark">
            {formatCountdown(remainingSec)}
          </Text>
        </View>
        <Pressable
          onPress={() => extend(30, notification)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={t('workouts.rest.addThirtyA11y')}
          className="h-10 flex-row items-center gap-1 rounded-xl border border-border bg-surface px-3 active:opacity-80 dark:border-border-dark dark:bg-surface-dark"
        >
          <Plus color={colors.foreground} size={14} strokeWidth={2.5} />
          <Text className="text-sm font-semibold text-foreground dark:text-foreground-dark">
            {t('workouts.rest.addThirty')}
          </Text>
        </Pressable>
        <Pressable
          onPress={stop}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={t('workouts.rest.skip')}
          className="h-10 w-10 items-center justify-center rounded-xl bg-foreground/10 active:opacity-80 dark:bg-foreground-dark/10"
        >
          <X color={colors.foreground} size={18} strokeWidth={2.5} />
        </Pressable>
      </View>
    </View>
  );
}
