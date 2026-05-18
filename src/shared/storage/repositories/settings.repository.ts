import { type SQLiteDatabase } from 'expo-sqlite';
import { useMemo } from 'react';

import { useDatabase } from '../db';

type SettingsRow = {
  key: string;
  value: string;
};

export class SettingsRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  get(key: string): string | null {
    const row = this.db.getFirstSync<SettingsRow>(
      'SELECT * FROM settings WHERE key = $key',
      { $key: key },
    );
    return row?.value ?? null;
  }

  set(key: string, value: string): void {
    this.db.runSync(
      `INSERT INTO settings (key, value) VALUES ($key, $value)
       ON CONFLICT(key) DO UPDATE SET value = $value`,
      { $key: key, $value: value },
    );
  }

  remove(key: string): void {
    this.db.runSync('DELETE FROM settings WHERE key = $key', { $key: key });
  }
}

export function useSettingsRepository(): SettingsRepository {
  const db = useDatabase();
  return useMemo(() => new SettingsRepository(db), [db]);
}
