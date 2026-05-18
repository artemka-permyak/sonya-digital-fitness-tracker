import { type SQLiteDatabase } from 'expo-sqlite';
import { useMemo } from 'react';

import { createId } from '@/shared/lib/create-id';
import { useDatabase } from '@/shared/storage';

import { type User } from '../types';

type UserRow = {
  id: string;
  name: string;
  email: string | null;
  created_at: string;
};

function fromRow(row: UserRow): User {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
  };
}

export type CreateUserInput = {
  name: string;
  email?: string | null;
};

export type UpdateUserInput = {
  name?: string;
  email?: string | null;
};

export class UserRepository {
  constructor(private readonly db: SQLiteDatabase) {}

  find(): User | null {
    const row = this.db.getFirstSync<UserRow>(
      'SELECT * FROM users ORDER BY created_at ASC LIMIT 1',
    );
    return row ? fromRow(row) : null;
  }

  create(input: CreateUserInput): User {
    const now = new Date().toISOString();
    const user: User = {
      id: createId(),
      name: input.name.trim(),
      email: input.email?.trim() || null,
      createdAt: now,
    };

    this.db.runSync(
      `INSERT INTO users (id, name, email, created_at)
       VALUES ($id, $name, $email, $createdAt)`,
      {
        $id: user.id,
        $name: user.name,
        $email: user.email,
        $createdAt: user.createdAt,
      },
    );

    return user;
  }

  update(id: string, patch: UpdateUserInput): void {
    const fields: string[] = [];
    const params: Record<string, string | null> = { $id: id };

    if (patch.name !== undefined) {
      fields.push('name = $name');
      params.$name = patch.name.trim();
    }
    if (patch.email !== undefined) {
      fields.push('email = $email');
      params.$email = patch.email?.trim() || null;
    }

    if (fields.length === 0) return;

    this.db.runSync(`UPDATE users SET ${fields.join(', ')} WHERE id = $id`, params);
  }

  clear(): void {
    this.db.runSync('DELETE FROM users');
  }
}

export function useUserRepository(): UserRepository {
  const db = useDatabase();
  return useMemo(() => new UserRepository(db), [db]);
}
