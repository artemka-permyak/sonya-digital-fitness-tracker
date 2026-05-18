import { create } from 'zustand';

import { type Workout } from '@/entities/workout/types';
import { type WorkoutExercise } from '@/entities/workout-exercise';
import { type WorkoutSet } from '@/entities/workout-set';
import {
  type CreateSetInput,
  type WorkoutRepository,
} from '@/shared/storage/repositories/workout.repository';

type SetsByExercise = Record<string, WorkoutSet[]>;

type ActiveWorkoutState = {
  workout: Workout | null;
  exercises: WorkoutExercise[];
  setsByExercise: SetsByExercise;
  loadedFor: string | null;

  load: (repo: WorkoutRepository, workoutId: string) => void;
  reset: () => void;

  addExercise: (repo: WorkoutRepository, exerciseId: string) => WorkoutExercise | null;
  removeExercise: (repo: WorkoutRepository, workoutExerciseId: string) => void;

  addSet: (
    repo: WorkoutRepository,
    workoutExerciseId: string,
    input: Omit<CreateSetInput, 'workoutExerciseId'>,
  ) => WorkoutSet | null;
  updateSet: (
    repo: WorkoutRepository,
    workoutExerciseId: string,
    setId: string,
    patch: Partial<Pick<WorkoutSet, 'weight' | 'reps' | 'rpe' | 'isWarmup' | 'isCompleted'>>,
  ) => void;
  toggleSetCompleted: (
    repo: WorkoutRepository,
    workoutExerciseId: string,
    setId: string,
  ) => boolean;
  removeSet: (
    repo: WorkoutRepository,
    workoutExerciseId: string,
    setId: string,
  ) => void;

  finish: (repo: WorkoutRepository) => void;
};

function patchSet(
  state: ActiveWorkoutState,
  workoutExerciseId: string,
  setId: string,
  patch: Partial<WorkoutSet>,
): SetsByExercise {
  const current = state.setsByExercise[workoutExerciseId] ?? [];
  const next = current.map((s) => (s.id === setId ? { ...s, ...patch } : s));
  return { ...state.setsByExercise, [workoutExerciseId]: next };
}

export const useActiveWorkoutStore = create<ActiveWorkoutState>((set, get) => ({
  workout: null,
  exercises: [],
  setsByExercise: {},
  loadedFor: null,

  load: (repo, workoutId) => {
    if (get().loadedFor === workoutId && get().workout) return;
    const workout = repo.findById(workoutId);
    if (!workout) {
      set({ workout: null, exercises: [], setsByExercise: {}, loadedFor: workoutId });
      return;
    }
    const exercises = repo.listExercises(workoutId);
    const setsByExercise: SetsByExercise = {};
    for (const we of exercises) {
      setsByExercise[we.id] = repo.listSets(we.id);
    }
    set({ workout, exercises, setsByExercise, loadedFor: workoutId });
  },

  reset: () => set({ workout: null, exercises: [], setsByExercise: {}, loadedFor: null }),

  addExercise: (repo, exerciseId) => {
    const workout = get().workout;
    if (!workout) return null;
    const we = repo.addExercise(workout.id, exerciseId);
    set((state) => ({
      exercises: [...state.exercises, we],
      setsByExercise: { ...state.setsByExercise, [we.id]: [] },
    }));
    return we;
  },

  removeExercise: (repo, workoutExerciseId) => {
    repo.removeExercise(workoutExerciseId);
    set((state) => {
      const { [workoutExerciseId]: _removed, ...rest } = state.setsByExercise;
      return {
        exercises: state.exercises.filter((e) => e.id !== workoutExerciseId),
        setsByExercise: rest,
      };
    });
  },

  addSet: (repo, workoutExerciseId, input) => {
    const newSet = repo.addSet({ workoutExerciseId, ...input });
    set((state) => ({
      setsByExercise: {
        ...state.setsByExercise,
        [workoutExerciseId]: [...(state.setsByExercise[workoutExerciseId] ?? []), newSet],
      },
    }));
    return newSet;
  },

  updateSet: (repo, workoutExerciseId, setId, patch) => {
    repo.updateSet(setId, patch);
    set((state) => ({ setsByExercise: patchSet(state, workoutExerciseId, setId, patch) }));
  },

  toggleSetCompleted: (repo, workoutExerciseId, setId) => {
    const current = get().setsByExercise[workoutExerciseId]?.find((s) => s.id === setId);
    if (!current) return false;
    const next = !current.isCompleted;
    repo.updateSet(setId, { isCompleted: next });
    set((state) => ({
      setsByExercise: patchSet(state, workoutExerciseId, setId, { isCompleted: next }),
    }));
    return next;
  },

  removeSet: (repo, workoutExerciseId, setId) => {
    repo.removeSet(setId);
    set((state) => ({
      setsByExercise: {
        ...state.setsByExercise,
        [workoutExerciseId]: (state.setsByExercise[workoutExerciseId] ?? []).filter(
          (s) => s.id !== setId,
        ),
      },
    }));
  },

  finish: (repo) => {
    const workout = get().workout;
    if (!workout) return;
    repo.finish(workout.id);
    set((state) =>
      state.workout
        ? {
            workout: {
              ...state.workout,
              status: 'completed',
              finishedAt: new Date().toISOString(),
            },
          }
        : state,
    );
  },
}));
