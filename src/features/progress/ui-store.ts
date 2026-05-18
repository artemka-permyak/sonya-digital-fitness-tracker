import { create } from 'zustand';

type ProgressUIState = {
  selectedExerciseId: string | null;
  setSelectedExerciseId: (id: string | null) => void;
};

export const useProgressUIStore = create<ProgressUIState>((set) => ({
  selectedExerciseId: null,
  setSelectedExerciseId: (id) => set({ selectedExerciseId: id }),
}));
