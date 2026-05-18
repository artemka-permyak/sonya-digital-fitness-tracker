# Sonya Fitness Tracker

Offline-first mobile workout tracker for strength training. Built with Expo, React Native and TypeScript. Single user, single device — no accounts, no sync, no telemetry.

## Features

- **Workout flow** — create a draft workout, add exercises from a library of 31 defaults (or your own custom ones), log sets with weight / reps / RPE, mark sets completed with success haptics, get a floating rest timer with `+30s` / `Skip` and a local push notification when rest is over, finish and lock the workout
- **Exercise library** — search with 200ms debounce, filter by muscle group (chest / back / legs / shoulders / arms / core / full body) and equipment (barbell / dumbbell / machine / bodyweight / cable), create custom exercises via a modal form
- **Dashboard** — time-of-day greeting, this-week stats (workouts, sets, volume), recent workouts, primary CTA that flips between *Start workout* and *Continue workout* when a draft exists, body weight quick log
- **Progress** — weekly volume bars over the last 8 weeks, estimated 1RM line per exercise (Epley formula), body weight trend, personal records (top weight, top reps, top set volume, est. 1RM) derived in-memory from completed sets
- **Settings** — system / light / dark theme, kg / lb units, English / Русский / system language, reset workout data, sign out, app version
- **Offline-first** — everything lives in a local SQLite database. No backend, no network calls

## Stack

- Expo SDK 55, React Native 0.83, React 19.2
- TypeScript with `strict` and `noUncheckedIndexedAccess`
- Expo Router (file-based routing in `src/app`, typed routes, modal screens)
- Zustand for in-memory state (theme, settings, active workout, rest timer, current user, progress UI)
- NativeWind 4 (Tailwind for RN) with a token-based light/dark palette
- React Hook Form + Zod for typed forms with translated error messages
- expo-sqlite (sync API) for storage, with a `PRAGMA user_version` migration runner and idempotent default exercise seeding
- expo-notifications for the rest timer
- expo-haptics for set completion, finish workout and rest expiry
- expo-localization for system language detection
- i18next + react-i18next
- date-fns for week boundaries (`startOfWeek` with `weekStartsOn: 1`)
- react-native-gifted-charts on top of react-native-svg for line + bar charts
- lucide-react-native icons

## Getting started

```bash
npm install
npm run start
```

Open on a simulator with `i` (iOS) or `a` (Android). Project uses Expo SDK 55 — if Expo Go on the App Store does not yet ship that SDK, run `npx expo run:ios --device` for a personal development build instead.

## Scripts

| | |
| --- | --- |
| `npm run start` | start Metro |
| `npm run ios` | run on iOS simulator |
| `npm run android` | run on Android emulator |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Expo flat config + Prettier) |
| `npm run format` | Prettier write |

## Project structure

Feature-Sliced Design adapted for Expo Router. Each layer can only import from layers below it; the layers below never import from above.

```
src/
  app/             # Expo Router screens — pages live here
    (tabs)/        # bottom-tab group: dashboard / workouts / exercises / progress / settings
    workout/       # nested route: [id]/index + [id]/exercise-picker + create modal
    exercise/      # [id] details + create modal
    body-weight/   # log modal
    progress/      # exercise-picker modal
    login.tsx      # onboarding screen
    index.tsx      # root redirect (login vs tabs)
    _layout.tsx    # providers stack

  widgets/         # composite UI blocks tied to features
    dashboard-summary/
    workout-card/
    workout-exercise-block/
    rest-timer/
    exercise-card/
    personal-records/

  features/        # user-facing features
    auth/login-form
    exercises/{exercise-search, exercise-filters, create-exercise}
    workouts/{create-workout, add-exercise-to-workout, add-set, finish-workout}
    progress/{strength-chart, volume-chart, body-weight-tracker, ui-store}
    settings/{theme-switcher, unit-switcher, language-switcher, clear-demo-data}

  entities/        # domain types and per-entity stores / repositories
    user/, exercise/, workout/, workout-exercise/, workout-set/, body-weight/, personal-record/

  shared/          # no domain knowledge
    storage/       # DatabaseProvider + repositories
    settings/      # SettingsHydrator + Zustand settings store + key constants
    i18n/          # i18next init, en + ru resources, type augmentation
    theme/         # color tokens + Zustand theme store synced to nativewind
    notifications/ # rest-timer schedule + cancel helpers
    hooks/, lib/, ui/
```

## Design decisions worth pointing to in a portfolio review

**SQLite sync API, not async.** Local SQLite reads are sub-millisecond and most queries return tens to hundreds of rows. Using `db.getAllSync` / `db.runSync` lets the UI read straight from the database in render without `useEffect` / loading states. Migrations and seeds run inside `SQLiteProvider`'s `onInit`, so by the time React renders any route the database is open and seeded.

**Repository layer between SQL and UI.** Every table has a typed repository with a hook (`useExerciseRepository`, `useWorkoutRepository`, …). Repositories own the SQL, the parameter binding (always `$placeholder` form — no string concatenation), and the snake_case ↔ camelCase mapping. UI components never see SQL.

**Active workout = a Zustand store on top of the database, not React state.** The workout screen is the most interactive surface in the app. Every set toggle and inline edit writes through to the repository and updates a normalized store (`workout`, `exercises`, `setsByExercise`). The database is the source of truth on disk; the store is the source of truth at runtime. On screen mount we hydrate from the database, on unmount we reset.

**Personal records are derived, not stored.** A pure function (`derivePersonalRecords`) walks completed sets grouped by workout and returns up to four records (max weight, max reps, max set volume, estimated 1RM via Epley). It runs inside a `useMemo` next to the strength series hook so we only walk the data once. The `personal_records` table is reserved in the schema for the day this becomes too slow — until then YAGNI.

**Weight units handled in UI, not in the database.** All weights are stored in kilograms. `kgToDisplay(kg, unit)` and `displayToKg(value, unit)` convert at the UI boundary, with `formatWeight` and `formatWeightValue` helpers for display. Switching units is instant and lossless.

**i18n with strict types.** Both English and Russian resources are typed; `t` only accepts keys that exist. Zod schemas store the translation key as the error message and `useTranslation`'s `t` resolves it at render — validation messages are translated, not just static UI strings.

**Theme persistence via the same settings infrastructure.** `useThemeStore` stays dependency-free (it knows nothing about storage). `SettingsHydrator` reads the persisted preference on mount and calls `setPreference`; the `ThemeSwitcher` component writes through to the settings repository on every change. One direction, no circular imports.

**Rest timer with local notifications.** When a set is marked complete, the rest-timer store schedules an `expo-notifications` `TIME_INTERVAL` trigger (with permission request on first use) so the user gets pinged even if the screen is asleep or the app is in background. Skipping or extending the timer cancels and reschedules.

**Chart layout measured at runtime.** `react-native-gifted-charts` uses fixed `spacing` for plot points; with `onLayout` we measure the container width and compute spacing dynamically so charts stretch to the full card width regardless of point count. Y-axis offset is clamped to `>= 0` to avoid negative axis labels for non-negative data, and Y labels are formatted to integers via `formatYLabel`.

## License

MIT.
