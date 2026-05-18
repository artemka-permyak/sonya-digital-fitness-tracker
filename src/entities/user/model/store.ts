import { create } from 'zustand';

import { type User } from '../types';

import { type CreateUserInput, type UserRepository } from './user.repository';

type UserState = {
  user: User | null;
  isHydrated: boolean;
  hydrate: (repo: UserRepository) => void;
  signIn: (repo: UserRepository, input: CreateUserInput) => User;
  signOut: (repo: UserRepository) => void;
};

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  isHydrated: false,

  hydrate: (repo) => {
    if (get().isHydrated) return;
    const user = repo.find();
    set({ user, isHydrated: true });
  },

  signIn: (repo, input) => {
    const existing = get().user;
    if (existing) return existing;
    const user = repo.create(input);
    set({ user });
    return user;
  },

  signOut: (repo) => {
    repo.clear();
    set({ user: null });
  },
}));
