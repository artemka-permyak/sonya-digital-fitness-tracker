import { type SQLiteDatabase } from 'expo-sqlite';
import { useMemo } from 'react';

import {
  type Equipment,
  type Exercise,
  type MuscleGroup,
} from '@/entities/exercise';
import { createId } from '@/shared/lib/create-id';

import { useDatabase } from '../db';

type ExerciseRow = {
  id: string;
  name: string;
  muscle_group: MuscleGroup;
  equipment: Equipment;
  is_custom: number;
  created_at: string;
  updated_at: string;
};

function fromRow(row: ExerciseRow): Exercise {
  return {
    id: row.id,
    name: row.name,
    muscleGroup: row.muscle_group,
    equipment: row.equipment,
    isCustom: row.is_custom === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export type ExerciseFilters = {
  muscleGroup?: MuscleGroup;
  equipment?: Equipment;
  query?: string;
};

export type CreateExerciseInput = {
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
};

export class ExerciseRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  list(filters: ExerciseFilters = {}): Exercise[] {
    const where: string[] = [];
    const params: Record<string, string> = {};

    if (filters.muscleGroup) {
      where.push('muscle_group = $muscleGroup');
      params.$muscleGroup = filters.muscleGroup;
    }
    if (filters.equipment) {
      where.push('equipment = $equipment');
      params.$equipment = filters.equipment;
    }
    if (filters.query?.trim()) {
      where.push('LOWER(name) LIKE $query');
      params.$query = `%${filters.query.trim().toLowerCase()}%`;
    }

    const sql = `
      SELECT * FROM exercises
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY name ASC
    `;
    return this.db.getAllSync<ExerciseRow>(sql, params).map(fromRow);
  }

  findById(id: string): Exercise | null {
    const row = this.db.getFirstSync<ExerciseRow>(
      'SELECT * FROM exercises WHERE id = $id',
      { $id: id },
    );
    return row ? fromRow(row) : null;
  }

  count(): number {
    const row = this.db.getFirstSync<{ c: number }>('SELECT COUNT(*) as c FROM exercises');
    return row?.c ?? 0;
  }

  create(input: CreateExerciseInput): Exercise {
    const now = new Date().toISOString();
    const exercise: Exercise = {
      id: createId(),
      name: input.name.trim(),
      muscleGroup: input.muscleGroup,
      equipment: input.equipment,
      isCustom: true,
      createdAt: now,
      updatedAt: now,
    };

    this.db.runSync(
      `INSERT INTO exercises (id, name, muscle_group, equipment, is_custom, created_at, updated_at)
       VALUES ($id, $name, $muscleGroup, $equipment, 1, $createdAt, $updatedAt)`,
      {
        $id: exercise.id,
        $name: exercise.name,
        $muscleGroup: exercise.muscleGroup,
        $equipment: exercise.equipment,
        $createdAt: exercise.createdAt,
        $updatedAt: exercise.updatedAt,
      },
    );

    return exercise;
  }

  deleteCustom(id: string): void {
    this.db.runSync('DELETE FROM exercises WHERE id = $id AND is_custom = 1', {
      $id: id,
    });
  }

  clearAll(): void {
    this.db.runSync('DELETE FROM exercises');
  }
}

export function useExerciseRepository(): ExerciseRepository {
  const db = useDatabase();
  return useMemo(() => new ExerciseRepository(db), [db]);
}
