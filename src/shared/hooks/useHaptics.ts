import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

type HapticKind = 'success' | 'warning' | 'error' | 'light' | 'medium' | 'heavy' | 'selection';

export function useHaptics() {
  return useCallback((kind: HapticKind) => {
    switch (kind) {
      case 'success':
        return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      case 'warning':
        return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      case 'error':
        return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      case 'light':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      case 'medium':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      case 'heavy':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      case 'selection':
        return Haptics.selectionAsync();
    }
  }, []);
}
