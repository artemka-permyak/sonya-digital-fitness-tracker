import { create } from 'zustand';

type RestTimerState = {
  endsAt: number | null;
  durationSec: number;
  start: (seconds: number) => void;
  extend: (extraSeconds: number) => void;
  stop: () => void;
};

const DEFAULT_DURATION_SEC = 90;

export const useRestTimerStore = create<RestTimerState>((set, get) => ({
  endsAt: null,
  durationSec: DEFAULT_DURATION_SEC,

  start: (seconds) => {
    const duration = seconds > 0 ? seconds : DEFAULT_DURATION_SEC;
    set({ endsAt: Date.now() + duration * 1000, durationSec: duration });
  },

  extend: (extraSeconds) => {
    const { endsAt } = get();
    if (!endsAt) return;
    set({ endsAt: endsAt + extraSeconds * 1000 });
  },

  stop: () => set({ endsAt: null }),
}));
