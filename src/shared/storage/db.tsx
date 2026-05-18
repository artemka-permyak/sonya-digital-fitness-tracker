import {
  SQLiteProvider,
  useSQLiteContext,
  type SQLiteDatabase,
} from 'expo-sqlite';
import { type ReactNode } from 'react';

import { runMigrations } from './migrations';
import { seedDefaultExercises } from './seed';

export const DATABASE_NAME = 'sonya-fitness.db';

async function onInit(db: SQLiteDatabase): Promise<void> {
  runMigrations(db);
  seedDefaultExercises(db);
}

type DatabaseProviderProps = {
  children: ReactNode;
};

export function DatabaseProvider({ children }: DatabaseProviderProps) {
  return (
    <SQLiteProvider databaseName={DATABASE_NAME} onInit={onInit}>
      {children}
    </SQLiteProvider>
  );
}

export function useDatabase(): SQLiteDatabase {
  return useSQLiteContext();
}
