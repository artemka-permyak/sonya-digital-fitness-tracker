import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import { useUserStore } from '@/entities/user';
import { type Workout } from '@/entities/workout';
import { useTranslation } from '@/shared/i18n';
import { calculateTotalVolume } from '@/shared/lib/calculate-volume';
import { getThisWeek } from '@/shared/lib/date-range';
import { useWorkoutRepository } from '@/shared/storage';
import { AppScreen } from '@/shared/ui/app-screen';
import {
  DashboardGreeting,
  DraftWorkoutBanner,
  QuickActions,
  RecentWorkoutsList,
  WeekStatsCard,
} from '@/widgets/dashboard-summary';

type WeekStats = {
  workouts: number;
  completedSets: number;
  volume: number;
};

type RecentSummary = {
  workout: Workout;
  setsCount: number;
  volume: number;
};

const MAX_RECENT = 3;

export default function DashboardScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const repo = useWorkoutRepository();
  const user = useUserStore((s) => s.user);
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, []),
  );

  const { activeDraft, weekStats, recent } = useMemo(() => {
    const week = getThisWeek();

    const draftList = repo.list({ status: 'draft', limit: 1 });
    const draft = draftList[0] ?? null;

    const completedThisWeek = repo.list({
      status: 'completed',
      from: week.fromIso,
      to: week.toIso,
    });

    let totalVolume = 0;
    let totalCompletedSets = 0;
    for (const workout of completedThisWeek) {
      const sets = repo
        .listExercises(workout.id)
        .flatMap((we) => repo.listSets(we.id));
      totalVolume += calculateTotalVolume(sets);
      totalCompletedSets += sets.filter((s) => s.isCompleted).length;
    }

    const recentCompleted = repo
      .list({ status: 'completed', limit: MAX_RECENT })
      .map<RecentSummary>((workout) => {
        const sets = repo
          .listExercises(workout.id)
          .flatMap((we) => repo.listSets(we.id));
        return {
          workout,
          setsCount: sets.length,
          volume: calculateTotalVolume(sets),
        };
      });

    return {
      activeDraft: draft,
      weekStats: {
        workouts: completedThisWeek.length,
        completedSets: totalCompletedSets,
        volume: totalVolume,
      } satisfies WeekStats,
      recent: recentCompleted,
    };
  }, [repo, refreshKey]);

  const handlePrimaryAction = () => {
    if (activeDraft) {
      router.push({ pathname: '/workout/[id]', params: { id: activeDraft.id } });
    } else {
      router.push('/workout/create');
    }
  };

  return (
    <AppScreen scroll>
      <View className="gap-5">
        <DashboardGreeting name={user?.name ?? t('dashboard.defaultName')} />

        {activeDraft ? (
          <DraftWorkoutBanner
            workout={activeDraft}
            onPress={() =>
              router.push({ pathname: '/workout/[id]', params: { id: activeDraft.id } })
            }
          />
        ) : null}

        <QuickActions
          primaryLabel={
            activeDraft ? t('dashboard.continueWorkout') : t('dashboard.startWorkout')
          }
          primaryHint={activeDraft ? activeDraft.title : t('dashboard.newSession')}
          onPrimary={handlePrimaryAction}
          onLogBodyWeight={() => router.push('/body-weight/log')}
        />

        <WeekStatsCard
          workouts={weekStats.workouts}
          completedSets={weekStats.completedSets}
          volume={weekStats.volume}
        />

        <RecentWorkoutsList items={recent} />
      </View>
    </AppScreen>
  );
}
