import { type SQLiteDatabase } from 'expo-sqlite';

import { type Equipment, type MuscleGroup } from '@/entities/exercise';
import { createId } from '@/shared/lib/create-id';

type SeedExercise = {
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
};

const DEFAULT_EXERCISES: readonly SeedExercise[] = [
  { name: 'Bench Press',           muscleGroup: 'chest',     equipment: 'barbell' },
  { name: 'Incline Dumbbell Press',muscleGroup: 'chest',     equipment: 'dumbbell' },
  { name: 'Push-up',               muscleGroup: 'chest',     equipment: 'bodyweight' },
  { name: 'Cable Fly',             muscleGroup: 'chest',     equipment: 'cable' },

  { name: 'Pull-up',               muscleGroup: 'back',      equipment: 'bodyweight' },
  { name: 'Barbell Row',           muscleGroup: 'back',      equipment: 'barbell' },
  { name: 'Lat Pulldown',          muscleGroup: 'back',      equipment: 'cable' },
  { name: 'Seated Cable Row',      muscleGroup: 'back',      equipment: 'cable' },
  { name: 'Dumbbell Row',          muscleGroup: 'back',      equipment: 'dumbbell' },

  { name: 'Back Squat',            muscleGroup: 'legs',      equipment: 'barbell' },
  { name: 'Front Squat',           muscleGroup: 'legs',      equipment: 'barbell' },
  { name: 'Deadlift',              muscleGroup: 'legs',      equipment: 'barbell' },
  { name: 'Romanian Deadlift',     muscleGroup: 'legs',      equipment: 'barbell' },
  { name: 'Leg Press',             muscleGroup: 'legs',      equipment: 'machine' },
  { name: 'Leg Curl',              muscleGroup: 'legs',      equipment: 'machine' },
  { name: 'Walking Lunge',         muscleGroup: 'legs',      equipment: 'dumbbell' },

  { name: 'Overhead Press',        muscleGroup: 'shoulders', equipment: 'barbell' },
  { name: 'Dumbbell Shoulder Press',muscleGroup:'shoulders', equipment: 'dumbbell' },
  { name: 'Lateral Raise',         muscleGroup: 'shoulders', equipment: 'dumbbell' },
  { name: 'Face Pull',             muscleGroup: 'shoulders', equipment: 'cable' },

  { name: 'Barbell Curl',          muscleGroup: 'arms',      equipment: 'barbell' },
  { name: 'Dumbbell Curl',         muscleGroup: 'arms',      equipment: 'dumbbell' },
  { name: 'Hammer Curl',           muscleGroup: 'arms',      equipment: 'dumbbell' },
  { name: 'Triceps Pushdown',      muscleGroup: 'arms',      equipment: 'cable' },
  { name: 'Skull Crusher',         muscleGroup: 'arms',      equipment: 'barbell' },
  { name: 'Dip',                   muscleGroup: 'arms',      equipment: 'bodyweight' },

  { name: 'Plank',                 muscleGroup: 'core',      equipment: 'bodyweight' },
  { name: 'Hanging Leg Raise',     muscleGroup: 'core',      equipment: 'bodyweight' },
  { name: 'Cable Crunch',          muscleGroup: 'core',      equipment: 'cable' },

  { name: 'Burpee',                muscleGroup: 'full_body', equipment: 'bodyweight' },
  { name: 'Clean and Press',       muscleGroup: 'full_body', equipment: 'barbell' },
];

export function seedDefaultExercises(db: SQLiteDatabase): { inserted: number } {
  const existing = db.getFirstSync<{ c: number }>(
    'SELECT COUNT(*) as c FROM exercises WHERE is_custom = 0',
  );
  if ((existing?.c ?? 0) > 0) return { inserted: 0 };

  const now = new Date().toISOString();
  let inserted = 0;

  db.withTransactionSync(() => {
    const stmt = db.prepareSync(
      `INSERT INTO exercises (id, name, muscle_group, equipment, is_custom, created_at, updated_at)
       VALUES ($id, $name, $muscleGroup, $equipment, 0, $createdAt, $updatedAt)`,
    );
    try {
      for (const ex of DEFAULT_EXERCISES) {
        stmt.executeSync({
          $id: createId(),
          $name: ex.name,
          $muscleGroup: ex.muscleGroup,
          $equipment: ex.equipment,
          $createdAt: now,
          $updatedAt: now,
        });
        inserted += 1;
      }
    } finally {
      stmt.finalizeSync();
    }
  });

  return { inserted };
}
