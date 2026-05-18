import { create } from 'zustand';

import {
  cancelRestNotification,
  scheduleRestNotification,
} from '@/shared/notifications/rest-timer';

type NotificationContent = {
  title: string;
  body: string;
};

type RestTimerState = {
  endsAt: number | null;
  durationSec: number;
  scheduledId: string | null;
  start: (seconds: number, notification?: NotificationContent) => void;
  extend: (extraSeconds: number, notification?: NotificationContent) => void;
  stop: () => void;
};

const DEFAULT_DURATION_SEC = 90;

async function scheduleAndStore(
  remainingSec: number,
  notification: NotificationContent | undefined,
  set: (partial: Partial<RestTimerState>) => void,
): Promise<void> {
  if (!notification) return;
  const id = await scheduleRestNotification(
    remainingSec,
    notification.title,
    notification.body,
  );
  set({ scheduledId: id });
}

export const useRestTimerStore = create<RestTimerState>((set, get) => ({
  endsAt: null,
  durationSec: DEFAULT_DURATION_SEC,
  scheduledId: null,

  start: (seconds, notification) => {
    const previousId = get().scheduledId;
    void cancelRestNotification(previousId);
    const duration = seconds > 0 ? seconds : DEFAULT_DURATION_SEC;
    set({
      endsAt: Date.now() + duration * 1000,
      durationSec: duration,
      scheduledId: null,
    });
    void scheduleAndStore(duration, notification, set);
  },

  extend: (extraSeconds, notification) => {
    const { endsAt, scheduledId } = get();
    if (!endsAt) return;
    void cancelRestNotification(scheduledId);
    const nextEndsAt = endsAt + extraSeconds * 1000;
    set({ endsAt: nextEndsAt, scheduledId: null });
    const remaining = Math.max(0, Math.ceil((nextEndsAt - Date.now()) / 1000));
    void scheduleAndStore(remaining, notification, set);
  },

  stop: () => {
    const { scheduledId } = get();
    void cancelRestNotification(scheduledId);
    set({ endsAt: null, scheduledId: null });
  },
}));
