import { type SQLiteDatabase } from 'expo-sqlite';
import { useMemo } from 'react';

import { type BodyWeightEntry } from '@/entities/body-weight';
import { createId } from '@/shared/lib/create-id';

import { useDatabase } from '../db';

type BodyWeightRow = {
  id: string;
  weight: number;
  measured_at: string;
};

function fromRow(row: BodyWeightRow): BodyWeightEntry {
  return {
    id: row.id,
    weight: row.weight,
    measuredAt: row.measured_at,
  };
}

export type CreateBodyWeightInput = {
  weight: number;
  measuredAt?: string;
};

export class BodyWeightRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  list(limit?: number): BodyWeightEntry[] {
    const sql = `
      SELECT * FROM body_weight_entries
      ORDER BY measured_at DESC
      ${limit ? `LIMIT ${Math.max(1, Math.floor(limit))}` : ''}
    `;
    return this.db.getAllSync<BodyWeightRow>(sql).map(fromRow);
  }

  latest(): BodyWeightEntry | null {
    const row = this.db.getFirstSync<BodyWeightRow>(
      'SELECT * FROM body_weight_entries ORDER BY measured_at DESC LIMIT 1',
    );
    return row ? fromRow(row) : null;
  }

  create(input: CreateBodyWeightInput): BodyWeightEntry {
    const entry: BodyWeightEntry = {
      id: createId(),
      weight: input.weight,
      measuredAt: input.measuredAt ?? new Date().toISOString(),
    };

    this.db.runSync(
      `INSERT INTO body_weight_entries (id, weight, measured_at)
       VALUES ($id, $weight, $measuredAt)`,
      {
        $id: entry.id,
        $weight: entry.weight,
        $measuredAt: entry.measuredAt,
      },
    );

    return entry;
  }

  delete(id: string): void {
    this.db.runSync('DELETE FROM body_weight_entries WHERE id = $id', { $id: id });
  }

  clearAll(): void {
    this.db.runSync('DELETE FROM body_weight_entries');
  }
}

export function useBodyWeightRepository(): BodyWeightRepository {
  const db = useDatabase();
  return useMemo(() => new BodyWeightRepository(db), [db]);
}
