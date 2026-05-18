# Sonya Fitness Tracker

Offline-first mobile workout tracker for strength training. Built with Expo, React Native and TypeScript.

## Stack

- Expo SDK 55, React Native 0.83, React 19.2, TypeScript (strict)
- Expo Router (file-based routing under `src/app/`)
- Zustand (state)
- NativeWind (Tailwind for RN, dark/light theme)
- Lucide icons, react-native-svg
- React Hook Form + Zod (forms, later stages)
- expo-sqlite (offline persistence, later stages)
- expo-haptics (later stages)

## Getting started

```bash
npm install
npm run start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR with Expo Go.

## Scripts

- `npm run start` — start Metro / Expo dev server
- `npm run ios` / `npm run android` — open on a device/simulator
- `npm run typecheck` — TypeScript without emitting
- `npm run lint` — ESLint
- `npm run format` — Prettier

## Project structure

```
src/
  app/           # Expo Router screens (tabs, modals, dynamic routes)
  widgets/       # Composite UI blocks (later stages)
  features/      # User-facing features (later stages)
  entities/      # Domain entities + repositories (later stages)
  shared/
    ui/          # Reusable primitives (AppScreen, AppButton, AppCard, ...)
    lib/         # Pure helpers (cn, formatters, calculators)
    theme/       # Color tokens + Zustand theme store
```

## Current state

Stage 1 scaffolding only:

- Expo Router with bottom tabs (Dashboard / Workouts / Exercises / Progress / Settings)
- NativeWind v4 with token-based light/dark palette
- Zustand theme store synced to NativeWind `colorScheme` and system Appearance
- `AppScreen`, `AppButton`, `AppCard` primitives
