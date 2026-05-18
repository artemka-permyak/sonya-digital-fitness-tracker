import { type SQLiteDatabase } from 'expo-sqlite';
import { useMemo } from 'react';

import { type Workout, type WorkoutStatus } from '@/entities/workout';
import { type WorkoutExercise } from '@/entities/workout-exercise';
import { type WorkoutSet } from '@/entities/workout-set';
import { createId } from '@/shared/lib/create-id';

import { useDatabase } from '../db';

type WorkoutRow = {
  id: string;
  title: string;
  started_at: string;
  finished_at: string | null;
  notes: string | null;
  status: WorkoutStatus;
  created_at: string;
  updated_at: string;
};

type WorkoutExerciseRow = {
  id: string;
  workout_id: string;
  exercise_id: string;
  order: number;
  notes: string | null;
};

type WorkoutSetRow = {
  id: string;
  workout_exercise_id: string;
  weight: number;
  reps: number;
  rpe: number | null;
  is_warmup: number;
  is_completed: number;
  created_at: string;
};

function workoutFromRow(row: WorkoutRow): Workout {
  return {
    id: row.id,
    title: row.title,
    startedAt: row.started_at,
    finishedAt: row.finished_at,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function exerciseFromRow(row: WorkoutExerciseRow): WorkoutExercise {
  return {
    id: row.id,
    workoutId: row.workout_id,
    exerciseId: row.exercise_id,
    order: row.order,
    notes: row.notes,
  };
}

function setFromRow(row: WorkoutSetRow): WorkoutSet {
  return {
    id: row.id,
    workoutExerciseId: row.workout_exercise_id,
    weight: row.weight,
    reps: row.reps,
    rpe: row.rpe,
    isWarmup: row.is_warmup === 1,
    isCompleted: row.is_completed === 1,
    createdAt: row.created_at,
  };
}

export type CreateWorkoutInput = {
  title: string;
  startedAt?: string;
  notes?: string;
};

export type CreateSetInput = {
  workoutExerciseId: string;
  weight: number;
  reps: number;
  rpe?: number | null;
  isWarmup?: boolean;
  isCompleted?: boolean;
};

export type WorkoutListFilters = {
  status?: WorkoutStatus;
  from?: string;
  to?: string;
  limit?: number;
};

export class WorkoutRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  list(filters: WorkoutListFilters = {}): Workout[] {
    const where: string[] = [];
    const params: Record<string, string> = {};
    if (filters.status) {
      where.push('status = $status');
      params.$status = filters.status;
    }
    if (filters.from) {
      where.push('started_at >= $from');
      params.$from = filters.from;
    }
    if (filters.to) {
      where.push('started_at <= $to');
      params.$to = filters.to;
    }

    const sql = `
      SELECT * FROM workouts
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY started_at DESC
      ${filters.limit ? `LIMIT ${Math.max(1, Math.floor(filters.limit))}` : ''}
    `;
    return this.db.getAllSync<WorkoutRow>(sql, params).map(workoutFromRow);
  }

  findById(id: string): Workout | null {
    const row = this.db.getFirstSync<WorkoutRow>(
      'SELECT * FROM workouts WHERE id = $id',
      { $id: id },
    );
    return row ? workoutFromRow(row) : null;
  }

  create(input: CreateWorkoutInput): Workout {
    const now = new Date().toISOString();
    const workout: Workout = {
      id: createId(),
      title: input.title.trim(),
      startedAt: input.startedAt ?? now,
      finishedAt: null,
      notes: input.notes?.trim() ?? null,
      status: 'draft',
      createdAt: now,
      updatedAt: now,
    };

    this.db.runSync(
      `INSERT INTO workouts (id, title, started_at, finished_at, notes, status, created_at, updated_at)
       VALUES ($id, $title, $startedAt, NULL, $notes, 'draft', $createdAt, $updatedAt)`,
      {
        $id: workout.id,
        $title: workout.title,
        $startedAt: workout.startedAt,
        $notes: workout.notes,
        $createdAt: workout.createdAt,
        $updatedAt: workout.updatedAt,
      },
    );

    return workout;
  }

  finish(id: string): void {
    const now = new Date().toISOString();
    this.db.runSync(
      `UPDATE workouts
       SET status = 'completed', finished_at = $finishedAt, updated_at = $updatedAt
       WHERE id = $id`,
      { $id: id, $finishedAt: now, $updatedAt: now },
    );
  }

  delete(id: string): void {
    this.db.runSync('DELETE FROM workouts WHERE id = $id', { $id: id });
  }

  clearAll(): void {
    this.db.execSync(
      `DELETE FROM workout_sets;
       DELETE FROM workout_exercises;
       DELETE FROM workouts;`,
    );
  }

  listExercises(workoutId: string): WorkoutExercise[] {
    return this.db
      .getAllSync<WorkoutExerciseRow>(
        `SELECT * FROM workout_exercises WHERE workout_id = $id ORDER BY "order" ASC`,
        { $id: workoutId },
      )
      .map(exerciseFromRow);
  }

  addExercise(workoutId: string, exerciseId: string): WorkoutExercise {
    const next = this.db.getFirstSync<{ next_order: number | null }>(
      `SELECT MAX("order") + 1 AS next_order FROM workout_exercises WHERE workout_id = $id`,
      { $id: workoutId },
    );
    const order = next?.next_order ?? 0;

    const we: WorkoutExercise = {
      id: createId(),
      workoutId,
      exerciseId,
      order,
      notes: null,
    };

    this.db.runSync(
      `INSERT INTO workout_exercises (id, workout_id, exercise_id, "order", notes)
       VALUES ($id, $workoutId, $exerciseId, $order, NULL)`,
      {
        $id: we.id,
        $workoutId: we.workoutId,
        $exerciseId: we.exerciseId,
        $order: we.order,
      },
    );

    return we;
  }

  removeExercise(workoutExerciseId: string): void {
    this.db.runSync('DELETE FROM workout_exercises WHERE id = $id', {
      $id: workoutExerciseId,
    });
  }

  listSets(workoutExerciseId: string): WorkoutSet[] {
    return this.db
      .getAllSync<WorkoutSetRow>(
        `SELECT * FROM workout_sets WHERE workout_exercise_id = $id ORDER BY created_at ASC`,
        { $id: workoutExerciseId },
      )
      .map(setFromRow);
  }

  addSet(input: CreateSetInput): WorkoutSet {
    const now = new Date().toISOString();
    const set: WorkoutSet = {
      id: createId(),
      workoutExerciseId: input.workoutExerciseId,
      weight: input.weight,
      reps: input.reps,
      rpe: input.rpe ?? null,
      isWarmup: input.isWarmup ?? false,
      isCompleted: input.isCompleted ?? false,
      createdAt: now,
    };

    this.db.runSync(
      `INSERT INTO workout_sets
         (id, workout_exercise_id, weight, reps, rpe, is_warmup, is_completed, created_at)
       VALUES ($id, $we, $weight, $reps, $rpe, $isWarmup, $isCompleted, $createdAt)`,
      {
        $id: set.id,
        $we: set.workoutExerciseId,
        $weight: set.weight,
        $reps: set.reps,
        $rpe: set.rpe,
        $isWarmup: set.isWarmup ? 1 : 0,
        $isCompleted: set.isCompleted ? 1 : 0,
        $createdAt: set.createdAt,
      },
    );

    return set;
  }

  updateSet(
    id: string,
    patch: Partial<Pick<WorkoutSet, 'weight' | 'reps' | 'rpe' | 'isWarmup' | 'isCompleted'>>,
  ): void {
    const fields: string[] = [];
    const params: Record<string, string | number | null> = { $id: id };

    if (patch.weight !== undefined) {
      fields.push('weight = $weight');
      params.$weight = patch.weight;
    }
    if (patch.reps !== undefined) {
      fields.push('reps = $reps');
      params.$reps = patch.reps;
    }
    if (patch.rpe !== undefined) {
      fields.push('rpe = $rpe');
      params.$rpe = patch.rpe;
    }
    if (patch.isWarmup !== undefined) {
      fields.push('is_warmup = $isWarmup');
      params.$isWarmup = patch.isWarmup ? 1 : 0;
    }
    if (patch.isCompleted !== undefined) {
      fields.push('is_completed = $isCompleted');
      params.$isCompleted = patch.isCompleted ? 1 : 0;
    }

    if (fields.length === 0) return;

    this.db.runSync(
      `UPDATE workout_sets SET ${fields.join(', ')} WHERE id = $id`,
      params,
    );
  }

  removeSet(id: string): void {
    this.db.runSync('DELETE FROM workout_sets WHERE id = $id', { $id: id });
  }
}

export function useWorkoutRepository(): WorkoutRepository {
  const db = useDatabase();
  return useMemo(() => new WorkoutRepository(db), [db]);
}
