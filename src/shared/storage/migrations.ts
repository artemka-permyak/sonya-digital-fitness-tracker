import { type SQLiteDatabase } from 'expo-sqlite';

export type Migration = {
  version: number;
  up: (db: SQLiteDatabase) => void;
};

const m1_initialSchema: Migration = {
  version: 1,
  up: (db) => {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS exercises (
        id           TEXT PRIMARY KEY NOT NULL,
        name         TEXT NOT NULL,
        muscle_group TEXT NOT NULL,
        equipment    TEXT NOT NULL,
        is_custom    INTEGER NOT NULL DEFAULT 0,
        created_at   TEXT NOT NULL,
        updated_at   TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_exercises_muscle_group ON exercises(muscle_group);
      CREATE INDEX IF NOT EXISTS idx_exercises_equipment    ON exercises(equipment);
      CREATE INDEX IF NOT EXISTS idx_exercises_is_custom    ON exercises(is_custom);

      CREATE TABLE IF NOT EXISTS workouts (
        id          TEXT PRIMARY KEY NOT NULL,
        title       TEXT NOT NULL,
        started_at  TEXT NOT NULL,
        finished_at TEXT,
        notes       TEXT,
        status      TEXT NOT NULL CHECK (status IN ('draft','completed')),
        created_at  TEXT NOT NULL,
        updated_at  TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_workouts_status     ON workouts(status);
      CREATE INDEX IF NOT EXISTS idx_workouts_started_at ON workouts(started_at);

      CREATE TABLE IF NOT EXISTS workout_exercises (
        id          TEXT PRIMARY KEY NOT NULL,
        workout_id  TEXT NOT NULL,
        exercise_id TEXT NOT NULL,
        "order"     INTEGER NOT NULL,
        notes       TEXT,
        FOREIGN KEY (workout_id)  REFERENCES workouts(id)  ON DELETE CASCADE,
        FOREIGN KEY (exercise_id) REFERENCES exercises(id) ON DELETE RESTRICT
      );

      CREATE INDEX IF NOT EXISTS idx_we_workout_id  ON workout_exercises(workout_id);
      CREATE INDEX IF NOT EXISTS idx_we_exercise_id ON workout_exercises(exercise_id);

      CREATE TABLE IF NOT EXISTS workout_sets (
        id                  TEXT PRIMARY KEY NOT NULL,
        workout_exercise_id TEXT NOT NULL,
        weight              REAL NOT NULL,
        reps                INTEGER NOT NULL,
        rpe                 REAL,
        is_warmup           INTEGER NOT NULL DEFAULT 0,
        is_completed        INTEGER NOT NULL DEFAULT 0,
        created_at          TEXT NOT NULL,
        FOREIGN KEY (workout_exercise_id) REFERENCES workout_exercises(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_ws_we_id ON workout_sets(workout_exercise_id);

      CREATE TABLE IF NOT EXISTS body_weight_entries (
        id          TEXT PRIMARY KEY NOT NULL,
        weight      REAL NOT NULL,
        measured_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_bw_measured_at ON body_weight_entries(measured_at);

      CREATE TABLE IF NOT EXISTS settings (
        key   TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS users (
        id         TEXT PRIMARY KEY NOT NULL,
        name       TEXT NOT NULL,
        email      TEXT,
        created_at TEXT NOT NULL
      );
    `);
  },
};

export const MIGRATIONS: readonly Migration[] = [m1_initialSchema];

export function runMigrations(db: SQLiteDatabase): { from: number; to: number } {
  const row = db.getFirstSync<{ user_version: number }>('PRAGMA user_version');
  const from = row?.user_version ?? 0;
  let current = from;

  db.execSync('PRAGMA foreign_keys = ON;');

  for (const m of MIGRATIONS) {
    if (m.version <= current) continue;
    db.withTransactionSync(() => {
      m.up(db);
      db.execSync(`PRAGMA user_version = ${m.version}`);
    });
    current = m.version;
  }

  return { from, to: current };
}
